#!/usr/bin/env node
// The memory and the gates of a client project: what is done, what comes next, what the client approved.
// Records are frozen when saved (sha256), so an approval always belongs to one exact text. No dependencies, Node.js 18+.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { esc, pdf } from '../../arcvance/scripts/visibility/report.mjs';
import { scanLine } from '../../arcvance/scripts/secure/secrets.mjs';

const HELP = `deliver.mjs <command>
  init "<project>" [--client "<name>"] [--adopt] [--small]   start; no client: the owner approves; --adopt when code already exists
  client "<name>"                                there is a client after all
  mode small|full                                the short way for a small job, or every step
  status | next | steps | log                    where it stands; the next step; every step; what happened
  features <a> <b> ...                           the features the journeys gave (adds; never removes)
  record <step> <scope> <file.md>                check and freeze a step's record
  keep <step> <scope> "<why it still holds>"     an outdated record that needs no change
  waive <step> <scope> "<reason>"                leave a step out, on the owner's word
  reopen <step> <scope> "<why>"                  what was decided changes; later records become outdated
  releases v1=a,b v2=c                           which features ship when
  sent <step> <scope>                            the owner sent it to the client
  reply <step> <scope> approved|changes "<their words>" --by "<name>"
  go <scope> "<the owner's words>"               the yes that a go-live needs
  size "<request>" --hours 2-4 [--trips data,access]   patch or full change
  change C1 done|declined "<why or proof>"        close a request
  totals <file.json>                             add up ranges and find the longest chain
  trace [feature]                                each requirement through spec, tickets, tests and QA
  page <file.md> ["<title>"]                     a page and PDF for the client
  check                                          no frozen record was changed, no key lies in the project's records
  stats [--by <email>]                           counts for a retro or a delivery review`;

// Each step: guide in references/steps, once per project / feature / release, the headings its record must have.
const S = (id, per, guide, heads, more = {}) => ({ id, per, guide, heads, ...more });
export const STEPS = [
  S('client-brief', 'project', 'client-brief', ['Sources', 'What they asked for', 'Contradictions', 'Open']),
  S('business-goals', 'project', 'business-goals', ['Problem', 'Users', 'Outcomes', 'In', 'Out', 'Limits', 'Horizon', 'Decisions', 'Open']),
  S('user-journeys', 'project', 'user-journeys', ['Journeys', 'Things', 'Features']),
  S('product-structure', 'project', 'product-structure', ['Structure', 'Cases', 'Rejected', 'What it means']),
  S('technology-choice', 'project', 'technology-choice', ['Choices', 'Limits']),
  S('feature-requirements', 'feature', 'business-goals', ['Purpose', 'Requirements', 'Rules', 'Out', 'Open'], { early: true }),
  S('feasibility-check', 'project', 'architecture-review', ['Checked', 'Findings', 'Verdict']),
  S('effort-planning', 'project', 'effort-planning', ['Summary', 'Lines', 'Assumptions']),
  S('requirements-document', 'project', 'requirements-document', ['Summary', 'Goals', 'Included', 'Not included', 'Features', 'Assumptions', 'How to approve'], { gate: 'client' }),
  S('delivery-roadmap', 'project', 'delivery-roadmap', ['Releases', 'Risks']),
  S('app-setup', 'project', 'app-setup', ['What runs', 'Checks']),
  S('ui-ux-design', 'feature', 'ui-ux-design', ['Flows', 'Screens', 'States', 'Access', 'Decisions']),
  S('ui-ux-review', 'release', 'ui-ux-review', ['Checked', 'Findings', 'Verdict']),
  S('client-ui-approval', 'release', 'client-ui-approval', ['What to look at', 'Still open', 'How to approve'], { gate: 'client' }),
  S('system-architecture', 'project', 'system-architecture', ['Architecture', 'Data', 'Access', 'Security', 'Delivery', 'Operations', 'Decisions']),
  S('feature-architecture', 'feature', 'system-architecture', ['Data', 'Contract', 'Failure', 'Testing', 'Decisions']),
  S('architecture-review', 'release', 'architecture-review', ['Checked', 'Findings', 'Verdict']),
  S('feature-specification', 'feature', 'feature-specification', ['Problem', 'Stories', 'Acceptance', 'Contract', 'Tests', 'Out'], { ids: true }),
  S('task-breakdown', 'feature', 'task-breakdown', ['Order', 'Tickets'], { ids: true }),
  S('development', 'feature', 'development', ['Built', 'Evidence', 'Left'], { built: true }),
  S('code-review', 'feature', 'code-review', ['Standards', 'Spec', 'Records', 'Security', 'Verdict']),
  S('test-cases', 'feature', 'test-cases', ['Environment', 'Checks', 'Gaps'], { ids: true }),
  S('quality-testing', 'feature', 'quality-testing', ['Result', 'Checks', 'Not run'], { ids: true }),
  S('data-privacy', 'release', 'data-privacy', ['Personal data', 'Documents', 'Gaps']),
  S('security-review', 'release', 'security-review', ['Keys', 'Packages', 'Access', 'Live settings', 'Findings', 'Not tried', 'Verdict']),
  S('user-guide', 'release', 'user-guide', ['Pages', 'Checked']),
  S('client-acceptance', 'release', 'client-acceptance', ['What is new', 'Acceptance checks', 'Known issues', 'Handover'], { gate: 'client' }),
  S('production-launch', 'release', 'production-launch', ['Runbook', 'Smoke checks', 'Way back', 'Result'], { go: true }),
  S('post-launch-support', 'release', 'post-launch-support', ['Window', 'Checks', 'Outcomes']),
  S('lessons-learned', 'release', 'lessons-learned', ['Numbers', 'What repeated', 'Changes']),
];
const ADOPT = S('project-takeover', 'project', 'project-takeover', ['What exists', 'Works today', 'Differences', 'Backlog', 'Open']);
// A verdict other than "Verdict: pass" sends the work back instead of forward.
const JUDGED = new Set(['feasibility-check', 'ui-ux-review', 'architecture-review', 'code-review', 'quality-testing', 'security-review']);
const CLIENT_READS = new Set(['requirements-document', 'client-ui-approval', 'client-acceptance']);
export const TRIPS = {
  screen: 'a new screen', journey: 'a new journey, or a step in one', data: 'a new thing or field to store, or a changed API',
  access: 'who may see or do something', vendor: 'a new service or package', promise: 'a security, privacy, legal or accessibility promise',
  approved: 'something the client approved: scope, price or date', heavy: 'a technical risk not yet proven', structure: 'the structure most features hang on',
};

const git = (root, ...a) => { const g = spawnSync('git', a, { cwd: root, encoding: 'utf8' }); return g.status === 0 ? g.stdout.trimEnd() : null; };
// Product files that differ from the version the security review looked at. Null: no git to ask.
export function changedSince(root, commit) {
  const own = ['--', '.', ':(exclude).arcvance', ':(exclude).claude', ':(exclude,glob)**/*.md'];
  const diff = commit && git(root, 'diff', '--name-only', commit, ...own); const fresh = git(root, 'ls-files', '--others', '--exclude-standard', ...own);
  return typeof diff !== 'string' || fresh === null ? null : [...new Set(`${diff}\n${fresh}`.split('\n').filter(Boolean))];
}
const now = () => new Date().toISOString();
const key = (step, scope) => `${step}@${scope}`;
const hash = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const words = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const die = (m) => { throw new Error(m); };
// A record is a plain file inside the project's folder: no link that leads out, nothing huge.
function inside(root, file) {
  const abs = path.resolve(file); const base = path.join(root, BASE); const rel = path.relative(base, abs);
  if (rel.startsWith('..') || path.isAbsolute(rel) || !abs.endsWith('.md')) die(`the record must be a .md file in ${BASE}/`);
  if (!fs.existsSync(abs)) die(`${file} does not exist`);
  if (path.relative(fs.realpathSync(base), fs.realpathSync(abs)) !== rel) die(`${file} is a link; the record must be the file itself`);
  const st = fs.statSync(abs); if (!st.isFile() || st.size > 1_000_000) die(`${file} is not a normal text file under 1 MB`);
  return abs;
}
// Where a key lies in the records, never the key itself.
const keysIn = (text, name) => text.split('\n').flatMap((l, i) => scanLine(l, name).map((x) => `${name}:${i + 1}: ${x.label}`));
function leaks(root) {
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isSymbolicLink() || e.name === '.lock' ? [] : e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
  return walk(path.join(root, BASE)).filter((f) => /\.(md|json|txt|html|sh|csv|ya?ml|eml|log)$/i.test(f) && fs.statSync(f).size < 5_000_000).flatMap((f) => keysIn(fs.readFileSync(f, 'utf8'), path.relative(root, f).split(path.sep).join('/')));
}
const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// ---------- where it is saved ----------
const BASE = '.arcvance/deliver';
function home(from = process.cwd()) {
  for (let d = path.resolve(from); ; d = path.dirname(d)) {
    if (fs.existsSync(path.join(d, BASE, 'state.json'))) return d;
    if (fs.existsSync(path.join(d, '.git')) || path.dirname(d) === d) return null;
  }
}
const load = (root) => { try { return JSON.parse(fs.readFileSync(path.join(root, BASE, 'state.json'), 'utf8')); } catch (e) { return die(`${BASE}/state.json cannot be read (${e.message}). Restore it from git; nothing was changed.`); } };
// One command at a time: two agents that record at the same moment must not lose each other's work.
function lock(root) {
  const d = path.join(root, BASE, '.lock');
  for (let i = 0; i < 100; i++) {
    try { fs.mkdirSync(d); return () => fs.rmSync(d, { recursive: true, force: true }); } catch (e) {
      if (e.code !== 'EEXIST') throw e;
      try { if (Date.now() - fs.statSync(d).mtimeMs > 30_000) { fs.rmSync(d, { recursive: true, force: true }); continue; } } catch { continue; }
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 50);
    }
  }
  return die('another command is still saving; try again');
}
function save(root, s) { const f = path.join(root, BASE, 'state.json'); const t = `${f}.${process.pid}.tmp`; fs.writeFileSync(t, `${JSON.stringify(s, null, 2)}\n`); fs.renameSync(t, f); }
const me = () => words(spawnSync('git', ['config', 'user.email'], { encoding: 'utf8' }).stdout) || die('Set git config user.email first: every decision is saved with who made it.');

// ---------- order ----------
// A small job leaves these out. Never an approval, the code review, testing, data privacy or the security review.
export const FULL_ONLY = new Set(['product-structure', 'feasibility-check', 'effort-planning', 'ui-ux-review', 'feature-architecture', 'architecture-review', 'test-cases', 'user-guide', 'lessons-learned']);
export const stepsOf = (s) => (s.adopted ? [ADOPT, ...STEPS.slice(1)] : STEPS).filter((x) => !s.small || !FULL_ONLY.has(x.id));
const stepNamed = (s, id) => stepsOf(s).find((x) => x.id === id) ?? die(`unknown step "${id}". Steps: ${stepsOf(s).map((x) => x.id).join(', ')}`);
const release = (s) => s.releases.find((r) => r.id === s.current);
// Every (step, scope) in the order it is due. The early feature step covers all features, the rest only this release.
export function plan(s) {
  const r = release(s);
  return stepsOf(s).flatMap((x) => (x.per === 'project' ? ['project'] : x.per === 'release' ? (r ? [r.id] : []) : x.early ? s.features : r?.features ?? []).map((scope) => ({ step: x, scope })));
}
const settled = (rec, step) => Boolean(rec) && (rec.status === 'waived' || (rec.status === 'done' && (!step.gate || rec.gate === 'approved')));
// A feature's step waits for the project and release steps before it, and for its own; not for another feature.
const blocks = (a, b) => a.step.per !== 'feature' || b.step.per !== 'feature' || a.scope === b.scope;

export function ready(s) {
  const all = plan(s); const out = [];
  all.forEach((item, i) => {
    const rec = s.records[key(item.step.id, item.scope)];
    if (settled(rec, item.step)) return;
    if (all.slice(0, i).some((p) => blocks(p, item) && !settled(s.records[key(p.step.id, p.scope)], p.step))) return;
    const say = (kind, note) => out.push({ ...item, kind, note });
    if (!rec) return item.step.go && !s.go?.[item.scope] ? say('ask-go', 'the owner must say yes to this go-live first') : say('run', '');
    if (rec.status === 'outdated') return say('recheck', rec.why);
    if (rec.status === 'sent-back') return say('fix', rec.why);
    if (rec.gate === 'waiting') return say('client', `sent ${rec.sent.slice(0, 10)}`);
    return say('send', rec.file);
  });
  return out;
}

// ---------- what a record must hold ----------
const section = (md, name) => md.match(new RegExp(`^#{2,4}\\s+(?:[\\d.]+\\s+)?${name}\\b[^\\n]*\\n([\\s\\S]*?)(?=^#{1,2}\\s|(?![\\s\\S]))`, 'mi'))?.[1];
export const idsIn = (md) => [...new Set(String(md).match(/\b[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*-R\d+\b/g) ?? [])];
export const verdict = (md) => (md.match(/^\W*(?:verdict|result)\W*:\W*(pass|fix|stop)\b/im)?.[1] ?? '').toLowerCase();
export function problems(step, md) {
  const text = md.replace(/```[\s\S]*?```/g, ''); const out = [];
  for (const h of step.heads) { const t = section(text, h); if (t === undefined) out.push(`no "## ${h}" section`); else if (!t.trim()) out.push(`"${h}" is empty; write "None" and why`); }
  if (/\b(TODO|TBD|FIXME|lorem ipsum)\b/i.test(text)) out.push('it still holds a TODO, TBD or filler text');
  if (JUDGED.has(step.id) && !verdict(text)) out.push('it needs one line "Verdict: pass", "Verdict: fix" or "Verdict: stop"');
  if (keysIn(md, 'record.md').length) out.push('it holds something that looks like a password or key; take it out and change that key');
  return out;
}
const read = (root, rec) => (rec?.file && fs.existsSync(path.join(root, rec.file)) ? fs.readFileSync(path.join(root, rec.file), 'utf8') : '');
export function ticketFiles(root, feature) {
  const d = path.join(root, BASE, 'tickets', feature);
  return fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.endsWith('.md')).sort().map((f) => { const text = fs.readFileSync(path.join(d, f), 'utf8'); return { file: f, text, status: text.match(/^status:\s*(\S+)/m)?.[1] ?? 'none' }; }) : [];
}
const required = (root, s, feature) => idsIn(section(read(root, s.records[key('feature-requirements', feature)]), 'Requirements'));
function tampered(root, s) {
  return Object.entries(s.records).filter(([, r]) => r.file && r.hash).flatMap(([k, r]) => (!fs.existsSync(path.join(root, r.file)) ? [`${k}: ${r.file} is gone`] : hash(path.join(root, r.file)) !== r.hash ? [`${k}: ${r.file} was changed after it was frozen`] : []));
}

function movedOn(root, s, scope) {
  const c = changedSince(root, s.records[key('security-review', scope)]?.commit); if (!c?.length) return [];
  return [`${c.length} product file${c.length > 1 ? 's' : ''} changed after the security review (${c.slice(0, 5).join(', ')}): reopen security-review ${scope}, and test what changed`];
}
function outdate(s, step, scope, why) {
  const order = stepsOf(s); const at = order.findIndex((x) => x.id === step.id); const hit = [];
  for (const [k, r] of Object.entries(s.records)) {
    const [id, sc] = k.split('@'); const i = order.findIndex((x) => x.id === id); const x = order[i];
    if (i <= at || r.status === 'waived' || r.status === 'outdated') continue;
    const rel = s.releases.find((v) => v.id === (x.per === 'release' ? sc : scope));
    // What already went live stays as it was: a change to it belongs to the next release.
    const shipped = s.releases.find((v) => v.live && (v.id === sc || v.features.includes(sc)));
    if (shipped) continue;
    const touches = step.per === 'project' || x.per === 'project' || sc === scope || (x.per === 'release' && rel?.features.includes(scope)) || (step.per === 'release' && rel?.features.includes(sc));
    if (touches) { r.status = 'outdated'; r.why = why; delete r.gate; hit.push(k); }
  }
  return hit;
}

// ---------- sizes and estimates ----------
export const range = (t) => { const m = String(t ?? '').match(/^(\d+(?:\.\d+)?)(?:-(\d+(?:\.\d+)?))?$/); if (!m) return null; const r = [Number(m[1]), Number(m[2] ?? m[1])]; return r[0] <= r[1] ? r : null; };
export function sizeOf(trips, hours, limit = 8) {
  const why = trips.map((t) => TRIPS[t] ?? die(`unknown reason "${t}". Reasons: ${Object.keys(TRIPS).join(', ')}`));
  if (hours[1] > limit) why.push(`up to ${hours[1]} hours, over the ${limit} a patch may take`);
  return { size: why.length ? 'full' : 'patch', why };
}
export function addUp(items) {
  if (!Array.isArray(items) || !items.length) die('the estimate needs a list "items"');
  const by = new Map(); const pair = (x, what, name) => (Array.isArray(x) && x.length === 2 && x.every((n) => Number.isFinite(n) && n >= 0) && x[0] <= x[1] ? x : die(`${name}: ${what} must be [low, high]`));
  for (const it of items) {
    if (!it.name || by.has(it.name)) die(`each item needs its own name (${it.name ?? 'missing'})`);
    pair(it.hours, 'hours', it.name); pair(it.days, 'days', it.name); if (it.tokens) pair(it.tokens, 'tokens (millions)', it.name);
    if (!['agent', 'person', 'both'].includes(it.lead)) die(`${it.name}: lead must be agent, person or both`);
    if (!['low', 'medium', 'high'].includes(it.confidence)) die(`${it.name}: confidence must be low, medium or high`);
    if (!it.assumption) die(`${it.name}: name its weakest assumption`);
    by.set(it.name, it);
  }
  const sum = (f) => [0, 1].map((i) => Math.round(items.reduce((n, it) => n + (it[f]?.[i] ?? 0), 0) * 10) / 10);
  const chain = (i) => {
    const seen = new Map();
    const end = (name, open) => {
      if (open.includes(name)) die(`these wait for each other: ${[...open, name].join(' > ')}`);
      if (seen.has(name)) return seen.get(name);
      const it = by.get(name) ?? die(`${open.at(-1)} waits for "${name}", which is not in the list`);
      const before = (it.after ?? []).map((n) => end(n, [...open, name])).sort((a, b) => b.days - a.days)[0] ?? { days: 0, path: [] };
      const r = { days: before.days + it.days[i], path: [...before.path, name] }; seen.set(name, r); return r;
    };
    return [...by.keys()].map((n) => end(n, [])).sort((a, b) => b.days - a.days)[0];
  };
  const [low, high] = [chain(0), chain(1)]; const r1 = (n) => Math.round(n * 10) / 10;
  return { hours: sum('hours'), tokens: sum('tokens'), days: [r1(low.days), r1(high.days)], path: high.path };
}

// ---------- a page for the client ----------
export function page(md, title) {
  const inline = (t) => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  const out = []; let list = null; const close = () => { if (list) { out.push(`</${list}>`); list = null; } };
  const lines = md.replace(/^---\n[\s\S]*?\n---\n/, '').split('\n');
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]; const h = l.match(/^(#{1,4})\s+(.*)/); const li = l.match(/^\s*(?:([-*])|\d+[.)])\s+(.*)/);
    if (/^\s*\|/.test(l)) {
      close(); const rows = []; while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(lines[i++]); i--;
      const cells = rows.filter((r) => !/^[\s|:-]+$/.test(r)).map((r) => r.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => inline(c.trim().replace(/\\\|/g, '|'))));
      out.push(`<table>${cells.map((r, n) => `<tr>${r.map((c) => (n ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`).join('')}</table>`);
    } else if (h) { close(); out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`);
    } else if (li) { const k = li[1] ? 'ul' : 'ol'; if (list !== k) { close(); out.push(`<${k}>`); list = k; } out.push(`<li>${inline(li[2].replace(/^\[ \]/, '☐').replace(/^\[x\]/i, '☑'))}</li>`);
    } else if (!l.trim()) close(); else { close(); out.push(`<p>${inline(l)}</p>`); }
  }
  close();
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><meta name="robots" content="noindex"><title>${esc(title)}</title><style>@page{size:A4;margin:18mm}body{font:15px/1.6 system-ui,sans-serif;color:#1b1f24;max-width:760px;margin:40px auto;padding:0 20px}h1{font-size:28px;line-height:1.2}h2{font-size:20px;margin-top:34px;border-bottom:1px solid #d9dee4;padding-bottom:6px}h3{font-size:16px}h2,h3{break-after:avoid}table{border-collapse:collapse;width:100%;margin:14px 0;font-size:14px}th,td{border:1px solid #d9dee4;padding:7px 9px;text-align:left;vertical-align:top}th{background:#f4f6f8}tr{break-inside:avoid}code{background:#f4f6f8;padding:1px 4px}@media print{body{margin:0;padding:0;max-width:none}}</style><body>${out.join('\n')}</body></html>`;
}

// ---------- the guard: a hook that sees each edit and command before it happens ----------
const OUTWARD = /\b(git\s+(?:-\S+\s+(?:[^-\s]\S*\s+)?)*push|gh\s+(?:pr\s+merge|release\s+create)|glab\s+mr\s+merge|(?:npm|pnpm|yarn)\s+publish|(?:vercel|netlify|wrangler|firebase|fly|flyctl|eas)\b[^;&|]*\b(?:deploy|submit|--prod)|kubectl\s+(?:apply|delete)|helm\s+(?:install|upgrade|uninstall)|(?:terraform|tofu)\s+(?:apply|destroy)|docker\s+push|drop\s+(?:table|database|schema)|git\s+reset\s+--hard)\b/i;
const WRITES = />|\b(?:sed\s+-\w*i|perl\s+-\w*i|rm|mv|cp|tee|truncate|dd|unlink|ln)\b/;
export function guard(input) {
  const root = home(input.cwd || process.cwd()); if (!root) return null;
  const s = load(root); const t = input.tool_input ?? {}; const state = `${BASE}/state.json`;
  const frozen = new Set([state, ...Object.values(s.records).flatMap((r) => [r.file, ...(r.was ?? []).map((w) => w.file)]).filter(Boolean)]);
  const why = (f) => (f === state ? 'The state is changed only through deliver.mjs.' : `${f} is frozen: write a new file, then reopen and record the step.`);
  if (t.file_path || t.notebook_path) {
    let abs = path.resolve(input.cwd || root, t.file_path ?? t.notebook_path); try { abs = fs.realpathSync(abs); } catch { /* a new file */ }
    const rel = path.relative(fs.realpathSync(root), abs).split(path.sep).join('/'); return frozen.has(rel) ? ['deny', why(rel)] : null;
  }
  const cmd = String(t.command ?? ''); if (!cmd) return null;
  if (/^\s*node\s+("[^"]*|\S*)deliver\.mjs"?\s/.test(cmd) && !/[;&|<>`\n]|\$\(/.test(cmd.replace(/"[^"$`]*"/g, ''))) return null;
  const hit = [...frozen].find((f) => cmd.includes(path.basename(f)) && WRITES.test(cmd)); if (hit) return ['deny', why(hit)];
  const out = cmd.match(OUTWARD); return out ? ['ask', `"${words(out[0]).slice(0, 60)}" leaves this computer or cannot be undone. The owner decides.`] : null;
}
function hook() {
  try {
    const r = guard(JSON.parse(fs.readFileSync(0, 'utf8')));
    if (r) console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: r[0], permissionDecisionReason: r[1] } }));
  } catch { /* the guard never stops unrelated work */ }
}

// ---------- commands ----------
const forWhom = (s) => (s.client ? `for ${s.client}` : 'your own product, you approve');
const LINE = {
  approve: (x) => `approve ${x.step.id} ${x.scope}: show the owner ${x.note} and ask; then "reply ${x.step.id} ${x.scope} approved|changes \"<their words>\" --by <who>"`,
  run: (x) => `run ${x.step.id} ${x.scope}: guide ${x.step.guide}`,
  recheck: (x) => `recheck ${x.step.id} ${x.scope}: ${x.note}; write a new record, or "keep" it with a reason`,
  fix: (x) => `fix ${x.step.id} ${x.scope}: ${x.note}`,
  send: (x) => `send ${x.step.id} ${x.scope}: show the owner ${x.note}; when they have sent it, "sent ${x.step.id} ${x.scope}"`,
  client: (x) => `wait ${x.step.id} ${x.scope}: with the client, ${x.note}`,
  'ask-go': (x) => `ask production-launch ${x.scope}: ${x.note}, then "go ${x.scope}"`,
};
function sayNext(s) {
  const list = ready(s); const work = list.filter((x) => x.kind !== 'client');
  if (!plan(s).some((x) => x.step.id === 'feature-requirements') && settled(s.records['user-journeys@project'], {}) && !s.features.length) return console.log('NEXT name the features: features <a> <b>');
  if (!list.length) {
    const at = s.releases.findIndex((r) => r.id === s.current); const next = s.releases[at + 1];
    if (next) return console.log(`NEXT start ${next.id}: releases --start ${next.id}`);
    return console.log('NEXT finished: every release is done');
  }
  for (const [i, x] of [...work, ...list.filter((y) => y.kind === 'client')].entries()) console.log(`${i || !work.length ? 'ALSO' : 'NEXT'} ${LINE[x.kind === 'send' && !s.client ? 'approve' : x.kind](x)}`);
  if (!work.length) console.log('NEXT stop: only the client can move this on. Say what is with them and since when.');
}

function main(argv) {
  const opt = (n) => { const i = argv.indexOf(`--${n}`); if (i < 0) return undefined; const v = argv[i + 1]; const has = v !== undefined && !v.startsWith('--'); argv.splice(i, has ? 2 : 1); return has ? v : true; };
  const cmd = argv.shift();
  if (cmd === 'hook') return hook();
  if (!cmd || cmd === '--help' || cmd === 'help') return console.log(HELP);
  if (cmd === 'init') {
    const client = opt('client'); const adopted = Boolean(opt('adopt')); const small = Boolean(opt('small')); const name = words(argv[0]);
    if (home()) die('this project is already started; use status');
    if (!name || (client !== undefined && typeof client !== 'string')) die('usage: init "<project>" [--client "<name>"] [--adopt] [--small]');
    const by = me(); fs.mkdirSync(path.join(process.cwd(), BASE, 'sources'), { recursive: true });
    // The client's own files stay out of git until the owner decides otherwise.
    fs.writeFileSync(path.join(process.cwd(), BASE, '.gitignore'), 'sources/\n.lock/\n*.tmp\n');
    const s = { version: 1, name, client: client ?? null, adopted, small, created: now(), features: [], releases: [], current: null, records: {}, go: {}, changes: [], log: [{ at: now(), by, did: 'init' }] };
    save(process.cwd(), s); console.log(`${name}, ${forWhom(s)}: saved in ${BASE}`); return sayNext(s);
  }
  if (cmd === 'totals') { const r = addUp(JSON.parse(fs.readFileSync(argv[0] ?? die('usage: totals <file.json>'), 'utf8')).items); return console.log(`people: ${r.hours.join(' to ')} hours\nagents: ${r.tokens.join(' to ')} million tokens\ncalendar: ${r.days.join(' to ')} working days\nlongest chain: ${r.path.join(' > ')}`); }
  if (cmd === 'page') {
    const f = argv[0] ?? die('usage: page <file.md>'); const base = f.replace(/\.md$/, ''); if (base === f) die('give the .md file');
    const md = fs.readFileSync(f, 'utf8'); if (keysIn(md, f).length) die(`${f} holds something that looks like a password or key; no page was made`); fs.writeFileSync(`${base}.html`, page(md, argv[1] ?? md.match(/^# (.*)$/m)?.[1] ?? path.basename(base)));
    fs.rmSync(`${base}.pdf`, { force: true }); const p = pdf(`${base}.html`, `${base}.pdf`); return console.log(`page: ${base}.html\n${p ? `pdf: not made. ${p}` : `pdf: ${base}.pdf`}`);
  }
  for (const a of argv) if (keysIn(String(a), 'words').length) die('that text holds something that looks like a password or key. It was not saved. Change that key, and say it without the key.');
  // Also before a project is started: people ask what is coming.
  if (cmd === 'steps') {
    const at = home(); for (const x of stepsOf(at ? load(at) : {})) console.log(`${x.id} (per ${x.per}${x.gate ? ', client approves' : ''}${x.go ? ', needs the owner\'s yes' : ''}${FULL_ONLY.has(x.id) ? ', not in a small job' : ''}): guide ${x.guide}`);
    return;
  }
  const root = home() ?? die('NO_PROJECT: nothing started here. Use init.');
  const free = lock(root); process.once('exit', free);
  const s = load(root);
  const log = (did, more = {}) => s.log.push({ at: now(), by: me(), did, ...more });
  const target = () => {
    const [id, scope] = argv; const step = stepNamed(s, id);
    if (!plan(s).some((x) => x.step.id === id && x.scope === scope)) die(`${id} has no scope "${scope ?? ''}" now. It runs per ${step.per}: ${plan(s).filter((x) => x.step.id === id).map((x) => x.scope).join(', ') || 'nothing yet'}`);
    return { step, scope, k: key(id, scope), rec: s.records[key(id, scope)] };
  };
  const reason = (i) => words(argv[i]) || die('say why, in the owner\'s words');

  if (cmd === 'log') { for (const e of s.log.slice(-30)) console.log(`${e.at.slice(0, 16)} ${e.by}: ${e.did}${e.k ? ` ${e.k}` : ''}${e.why ? ` (${e.why})` : ''}`); return; }
  if (cmd === 'check') { const bad = tampered(root, s); if (bad.length) die(`${bad.join('\n')}\nRestore it from git, or "reopen" the step and record a new file.`); const l = leaks(root); if (l.length) die(`a password or key lies in the records. Change it where it was made, then take it out:\n${l.join('\n')}`); return console.log(`${Object.values(s.records).filter((r) => r.hash).length} records, all as they were frozen`); }
  if (cmd === 'status') {
    console.log(`${s.name}, ${forWhom(s)}${s.adopted ? ' (adopted)' : ''}${s.small ? ' (small: the short way)' : ''}\nrelease: ${s.current ?? 'not planned yet'}${s.releases.length ? ` of ${s.releases.map((r) => `${r.id} [${r.features.join(', ')}]${r.live ? ' live' : ''}`).join('; ')}` : ''}`);
    for (const { step, scope } of plan(s)) { const r = s.records[key(step.id, scope)]; if (r) console.log(`${settled(r, step) ? '✓' : '·'} ${step.id} ${scope}: ${r.status}${r.gate ? `, ${r.gate}` : ''}${r.why ? ` (${r.why})` : ''}`); }
    for (const t of tampered(root, s)) console.log(`WARNING ${t}`);
    const open = s.changes.filter((c) => c.status === 'open'); if (open.length) console.log(`changes open: ${open.map((c) => `${c.id} ${c.size}: ${c.request}`).join('; ')}`);
    return sayNext(s);
  }
  if (cmd === 'next') { const bad = tampered(root, s); if (bad.length) return console.log(`NEXT stop: ${bad.join('; ')}`); return sayNext(s); }
  if (cmd === 'trace') {
    const list = argv[0] ? [argv[0]] : s.features; let gaps = 0;
    for (const f of list) for (const id of required(root, s, f)) {
      const has = (n) => idsIn(read(root, s.records[key(n, f)])).includes(id); const t = ticketFiles(root, f).filter((x) => idsIn(x.text).includes(id)).map((x) => x.file.replace(/\.md$/, ''));
      const row = [['feature-specification', has('feature-specification')], ['task-breakdown', t.length > 0], ...(s.small ? [] : [['test cases', has('test-cases')]]), ['quality-testing', has('quality-testing')]]; const miss = row.filter(([, v]) => !v).map(([n]) => n); if (miss.length) gaps++;
      console.log(`${id}: ${t.join(', ') || 'no ticket'}${miss.length ? `; not in ${miss.join(', ')}` : '; complete'}`);
    }
    return console.log(gaps ? `${gaps} not complete yet` : 'every requirement is complete');
  }
  if (cmd === 'stats') {
    const by = opt('by'); const e = s.log.filter((x) => typeof by !== 'string' || x.by === by); const n = (d) => e.filter((x) => x.did === d).length;
    const waits = Object.entries(s.records).filter(([, r]) => r.sent && r.replied).map(([k, r]) => `${k} ${Math.round((Date.parse(r.replied) - Date.parse(r.sent)) / 864e5)} days`);
    return console.log(`from ${e[0]?.at.slice(0, 10) ?? '-'} to ${e.at(-1)?.at.slice(0, 10) ?? '-'}\nrecords ${n('record')}, refused ${n('refused')}, sent back ${n('sent-back')}, reopened ${n('reopen')}, waived ${n('waive')}\nclient: approved ${n('approved')}, asked for changes ${n('changes')}; waits: ${waits.join(', ') || 'none finished'}\nchanges: ${s.changes.filter((c) => c.size === 'patch').length} patches, ${s.changes.filter((c) => c.size === 'full').length} full\nleft out: ${e.filter((x) => x.did === 'waive').map((x) => `${x.k} (${x.why})`).join('; ') || 'nothing'}`);
  }

  if (cmd === 'client') {
    if (!words(argv[0])) die('usage: client "<name>"'); s.client = words(argv[0]); log('client', { why: s.client });
  } else if (cmd === 'mode') {
    if (!['small', 'full'].includes(argv[0])) die('usage: mode small|full'); s.small = argv[0] === 'small'; log('mode', { why: argv[0] });
  } else if (cmd === 'features') {
    if (!argv.length) return console.log(s.features.join('\n') || 'none yet');
    const before = s.features.length;
    for (const f of argv) { if (!NAME.test(f) || f === 'project' || /^v\d+$/.test(f)) die(`"${f}": use small letters, digits and hyphens, such as online-booking`); if (!s.features.includes(f)) s.features.push(f); }
    log('features', { why: argv.join(', ') });
    // What the client approved did not have this feature: they see it before it is built.
    if (s.features.length > before) for (const id of ['feasibility-check', 'effort-planning', 'requirements-document', 'delivery-roadmap']) { const x = s.records[key(id, 'project')]; if (x?.status === 'done') { x.status = 'outdated'; x.why = `new: ${s.features.slice(before).join(', ')}`; delete x.gate; } }
  } else if (cmd === 'releases') {
    const start = opt('start');
    if (typeof start === 'string') {
      const r = s.releases.find((x) => x.id === start) ?? die(`no release ${start}`); const left = ready(s); if (left.length) die(`${s.current} is not finished: ${left.map((x) => `${x.step.id} ${x.scope}`).join(', ')}`);
      s.current = r.id; log('start', { why: r.id });
    } else {
      if (!argv.length) die('usage: releases v1=a,b v2=c');
      const next = argv.map((a) => { const m = a.match(/^(v\d+)=(.+)$/) ?? die(`"${a}": write v1=feature,feature`); return { id: m[1], features: m[2].split(',').filter(Boolean) }; });
      const all = next.flatMap((r) => r.features);
      for (const f of all) if (!s.features.includes(f)) die(`"${f}" is not a feature: ${s.features.join(', ')}`);
      const twice = all.find((f, i) => all.indexOf(f) !== i); if (twice) die(`"${twice}" is in two releases`);
      for (const r of s.releases.filter((x) => x.live)) { const n = next.find((x) => x.id === r.id); if (!n || n.features.join() !== r.features.join()) die(`${r.id} is live and cannot change`); n.live = r.live; }
      s.releases = next; s.current = next.find((r) => r.id === s.current)?.id ?? next.find((r) => !r.live)?.id ?? next.at(-1).id;
      log('releases', { why: argv.join(' ') }); const none = s.features.filter((f) => !all.includes(f)); if (none.length) console.log(`in no release: ${none.join(', ')}`);
    }
  } else if (cmd === 'record') {
    const { step, scope, k, rec } = target(); const file = argv[2] ?? die('usage: record <step> <scope> <file.md>');
    const abs = inside(root, file); const rel = path.relative(root, abs).split(path.sep).join('/');
    if (rec?.status === 'done') die(`${k} is recorded already. If something changed: reopen ${step.id} ${scope} "<why>"`);
    const due = ready(s).find((x) => x.step.id === step.id && x.scope === scope); if (!due) die(`${k} is not due yet. Due now: ${ready(s).map((x) => `${x.step.id} ${x.scope}`).join(', ')}`);
    if (due.kind === 'ask-go') die(`${scope} has no yes from the owner. Ask them, then: go ${scope} "<their words>"`);
    const used = Object.entries(s.records).find(([, r]) => r.file === rel || r.was?.some((w) => w.file === rel)); if (used) die(`${rel} is already the record of ${used[0]}, and that is frozen. Write a new file.`);
    const md = fs.readFileSync(abs, 'utf8'); const bad = problems(step, md); const tickets = ticketFiles(root, scope);
    if (step.id === 'feature-requirements' && !idsIn(section(md, 'Requirements')).length) bad.push(`give every requirement an id such as ${scope.toUpperCase()}-R1`);
    if (step.id === 'task-breakdown' && !tickets.length) bad.push(`no ticket files in ${BASE}/tickets/${scope}/`);
    if (step.ids) { const have = idsIn(step.id === 'task-breakdown' ? tickets.map((t) => t.text).join('\n') : md); const miss = required(root, s, scope).filter((i) => !have.includes(i)); if (miss.length) bad.push(`it never mentions ${miss.join(', ')}`); }
    if (['security-review', 'client-acceptance', 'production-launch'].includes(step.id)) { const l = leaks(root); if (l.length) bad.push(`a password or key lies in the project's records: ${l.slice(0, 5).join('; ')}`); }
    if (step.id === 'security-review') { const c = changedSince(root, git(root, 'rev-parse', 'HEAD')); if (c?.length) bad.push(`commit the version you reviewed first; not committed: ${c.slice(0, 5).join(', ')}`); }
    if (['client-acceptance', 'production-launch'].includes(step.id)) bad.push(...movedOn(root, s, scope));
    if (step.built) { const open = tickets.filter((t) => t.status !== 'done'); if (open.length) bad.push(`not done yet: ${open.map((t) => t.file).join(', ')}`); }
    if (step.id === 'delivery-roadmap' && !s.releases.length) bad.push('set the releases first: releases v1=a,b');
    if (step.id === 'user-journeys' && !s.features.length) bad.push('name the features first: features <a> <b>');
    if (step.id === 'quality-testing' && verdict(md) === 'pass' && /\|\s*(fail(ed)?|blocked)\s*\|/i.test(md)) bad.push('the result says pass, but a check in the table failed or is blocked');
    if (CLIENT_READS.has(step.id) && /\b(tokens?|sub-?agents?|Claude|LLM)\b/i.test(section(md, 'Summary') ?? '')) bad.push('the client reads this: keep our own way of working out of the summary');
    if (bad.length) { log('refused', { k, why: bad.join('; ') }); save(root, s); die(`${rel} is not ready:\n- ${bad.join('\n- ')}`); }
    const was = rec?.file ? [...(rec.was ?? []), { file: rec.file, hash: rec.hash, at: rec.at }] : undefined;
    const back = JUDGED.has(step.id) && verdict(md) !== 'pass';
    s.records[k] = { status: back ? 'sent-back' : 'done', file: rel, hash: hash(abs), at: now(), by: me(), ...(was ? { was } : {}), ...(back ? { why: `verdict ${verdict(md)}: do what ${rel} lists, then record a new one` } : {}), ...(step.gate ? { gate: 'ready' } : {}), ...(step.id === 'security-review' ? { commit: git(root, 'rev-parse', 'HEAD') } : {}) };
    log(back ? 'sent-back' : 'record', { k }); if (step.go) release(s).live = now();
    console.log(`frozen: ${rel}`);
  } else if (cmd === 'keep') {
    const { k, rec, step } = target(); if (rec?.status !== 'outdated') die(`${k} is not outdated`); if (!rec.file) die(`${k} has no file`);
    const why = reason(2); if (JUDGED.has(step.id)) die(`${step.id} is a check: run it again, it cannot be kept`);
    rec.status = 'done'; delete rec.why; if (step.gate) rec.gate = 'ready'; log('keep', { k, why });
  } else if (cmd === 'waive') {
    const { k, step, rec } = target(); const why = reason(2); if (step.go || step.id === 'security-review' || step.id === 'development' || step.id === 'feature-requirements') die(`${step.id} cannot be left out`);
    if (rec?.status === 'done') die(`${k} is done already`); s.records[k] = { ...rec, status: 'waived', why, at: now(), by: me() }; delete s.records[k].gate; log('waive', { k, why });
  } else if (cmd === 'reopen') {
    const { k, rec, step, scope } = target(); if (!rec) die(`${k} was never recorded`); const why = reason(2);
    const r = s.releases.find((v) => v.live && (v.id === scope || v.features.includes(scope))); if (r) die(`${r.id} is live. Bring the change in with "size", and plan it into a later release`);
    rec.status = 'outdated'; rec.why = why; delete rec.gate; if (step.per === 'release') delete s.go[scope];
    const hit = outdate(s, step, scope, `${k} changed: ${why}`); for (const h of hit) if (h.startsWith('client-acceptance@')) delete s.go[h.split('@')[1]];
    log('reopen', { k, why }); console.log(hit.length ? `also outdated: ${hit.join(', ')}` : 'nothing later depends on it');
  } else if (cmd === 'sent') {
    const { k, rec, step } = target(); if (!step.gate) die(`${step.id} does not go to the client`); if (rec?.status !== 'done' || rec.gate !== 'ready') die(`${k} is not ready to send`);
    rec.gate = 'waiting'; rec.sent = now(); log('sent', { k });
  } else if (cmd === 'reply') {
    const by = opt('by'); const { k, rec, step, scope } = target(); const what = argv[2]; const said = words(argv[3]);
    if (!['approved', 'changes'].includes(what) || !said || typeof by !== 'string') die('usage: reply <step> <scope> approved|changes "<their words>" --by "<who said it>"');
    if (!s.client && rec?.status === 'done' && rec.gate === 'ready') { rec.gate = 'waiting'; rec.sent = now(); } // no client: the owner has it in front of them
    if (rec?.gate !== 'waiting') die(`${k} is not with the client`); if (hash(path.join(root, rec.file)) !== rec.hash) die(`${rec.file} is not the text that was sent`);
    rec.replied = now(); rec.reply = { by, said }; log(what, { k, why: `${by}: ${said}` });
    if (what === 'approved') rec.gate = 'approved'; else { rec.status = 'outdated'; rec.why = `${by} asked for changes: ${said}`; delete rec.gate; const hit = outdate(s, step, scope, rec.why); if (hit.length) console.log(`also outdated: ${hit.join(', ')}`); }
  } else if (cmd === 'go') {
    const scope = argv[0]; const why = reason(1); if (scope !== s.current) die(`the release now is ${s.current}`);
    if (!ready(s).some((x) => x.step.id === 'production-launch' && x.scope === scope)) die(`${scope} is not ready to go live`); const moved = movedOn(root, s, scope); if (moved.length) die(moved[0]); s.go[scope] = { at: now(), by: me(), said: why }; log('go', { k: scope, why });
  } else if (cmd === 'size') {
    const h = range(opt('hours')); const t = opt('trips'); const request = words(argv[0]); if (!request || !h) die('usage: size "<request>" --hours 2-4 [--trips data,access]');
    const r = sizeOf(typeof t === 'string' ? t.split(',').filter(Boolean) : [], h, s.patchHours ?? 8); const id = `C${s.changes.length + 1}`;
    s.changes.push({ id, request, size: r.size, why: r.why, hours: h, status: 'open', at: now(), by: me() }); log('size', { k: id, why: r.size });
    save(root, s); return console.log(`${id} ${r.size.toUpperCase()}: ${r.why.length ? r.why.join('; ') : 'touches nothing that needs a decision'}`);
  } else if (cmd === 'change') {
    const c = s.changes.find((x) => x.id === argv[0]) ?? die('usage: change C1 done|declined "<why or proof>"'); if (!['done', 'declined'].includes(argv[1])) die('done or declined'); c.status = argv[1]; c.note = reason(2); log(`change-${argv[1]}`, { k: c.id, why: c.note });
  } else die(`unknown command "${cmd}"\n${HELP}`);
  save(root, s); sayNext(s);
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { main(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exitCode = 1; }
}
