// Client projects in /arcvance: order, client approvals, frozen records. /arcvance-engineer: every practice is complete.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { FULL_ONLY, STEPS, TRIPS, addUp, guard, page, plan, problems, range, ready, sizeOf, verdict } from '../src/skills/arc-deliver/scripts/deliver.mjs';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const script = path.join(repo, 'src/skills/arc-deliver/scripts/deliver.mjs');
const env = { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_COUNT: '1', GIT_CONFIG_KEY_0: 'user.email', GIT_CONFIG_VALUE_0: 'asha@example.com' };
const run = (cwd, args) => spawnSync(process.execPath, [script, ...args], { cwd, encoding: 'utf8', env });
const ok = (d, ...a) => { const r = run(d, a); assert.equal(r.status, 0, `${a.join(' ')}\n${r.stderr}`); return r.stdout; };
const no = (d, re, ...a) => { const r = run(d, a); assert.equal(r.status, 1, `${a.join(' ')} should be refused\n${r.stdout}`); assert.match(r.stderr, re); };
const start = (...more) => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'deliver-')); ok(d, 'init', 'Tutor app', '--client', 'Asha Tutors', ...more); return d; };
let n = 0;
const text = (step, extra = '') => `# ${step.id}\n${step.heads.map((h) => `## ${h}\n${h === 'Requirements' ? 'BOOKING-R1: a customer can book. BOOKING-R2: and cancel.' : 'Something real.'}\n`).join('')}\nVerdict: pass\nBOOKING-R1 BOOKING-R2\n${extra}`;
const file = (d, body) => { const f = `.arcvance/deliver/r${++n}.md`; fs.writeFileSync(path.join(d, f), body); return f; };
const step = (id) => STEPS.find((s) => s.id === id);
const state = (d) => JSON.parse(fs.readFileSync(path.join(d, '.arcvance/deliver/state.json'), 'utf8'));
const ticket = (d, status) => { const t = path.join(d, '.arcvance/deliver/tickets/booking'); fs.mkdirSync(t, { recursive: true }); fs.writeFileSync(path.join(t, '01-book.md'), `status: ${status}\ncovers: BOOKING-R1, BOOKING-R2\n`); };
// Does whatever is due until `stop` is due.
function until(d, stop) {
  for (let i = 0; i < 80; i++) {
    const due = ready(state(d))[0]; if (!due) return null; const { step: s, scope, kind } = due; if (stop && s.id === stop) return due;
    if (kind === 'run') {
      if (s.id === 'user-journeys') ok(d, 'features', 'booking');
      if (s.id === 'delivery-roadmap') ok(d, 'releases', 'v1=booking');
      if (s.id === 'task-breakdown') ticket(d, 'open'); if (s.id === 'development') ticket(d, 'done');
      ok(d, 'record', s.id, scope, file(d, text(s)));
    } else if (kind === 'send') ok(d, 'sent', s.id, scope);
    else if (kind === 'client') ok(d, 'reply', s.id, scope, 'approved', 'Yes, go on', '--by', 'Mina');
    else if (kind === 'ask-go') ok(d, 'go', scope, 'Yes, tonight');
    else assert.fail(`${kind} ${s.id}`);
  }
  return assert.fail('never finished');
}

test('a whole client project runs from intake to retro, in order', () => {
  const d = start(); assert.equal(until(d), null);
  assert.match(ok(d, 'next'), /finished/); assert.match(ok(d, 'check'), /all as they were frozen/); assert.match(ok(d, 'trace'), /every requirement is complete/);
  assert.match(ok(d, 'stats'), /approved 3/); assert.ok(state(d).releases[0].live);
  no(d, /v1 is live/, 'reopen', 'ui-ux-design', 'booking', 'new colour');
  // Something new after that is its own feature in the next release.
  ok(d, 'features', 'reminders'); assert.match(ok(d, 'next'), /run feature-requirements reminders/);
});

test('nothing is recorded early, twice, from outside, unfinished or with a key in it', () => {
  const d = start(); const intake = text(step('client-brief'));
  no(d, /not due yet/, 'record', 'business-goals', 'project', file(d, text(step('business-goals'))));
  no(d, /must be a \.md file in/, 'record', 'client-brief', 'project', '../x.md');
  no(d, /no "## Open" section/, 'record', 'client-brief', 'project', file(d, intake.replace('## Open', '## Else')));
  no(d, /TODO/, 'record', 'client-brief', 'project', file(d, `${intake}\nTODO`));
  no(d, /password or key/, 'record', 'client-brief', 'project', file(d, `${intake}\nghp_${'a1B2c3D4e5F6'.repeat(3)}`));
  const f = file(d, intake); ok(d, 'record', 'client-brief', 'project', f);
  no(d, /recorded already/, 'record', 'client-brief', 'project', f);
});

test('a frozen record that was edited stops the run', () => {
  const d = start(); const f = file(d, text(step('client-brief'))); ok(d, 'record', 'client-brief', 'project', f);
  fs.appendFileSync(path.join(d, f), 'one more promise'); no(d, /changed after it was frozen/, 'check'); assert.match(ok(d, 'next'), /NEXT stop/);
});

test('only the client\'s own yes opens the gate, and it belongs to one text', () => {
  const d = start(); until(d, 'requirements-document'); const f = file(d, text(step('requirements-document'))); ok(d, 'record', 'requirements-document', 'project', f);
  no(d, /not due yet/, 'record', 'delivery-roadmap', 'project', file(d, text(step('delivery-roadmap'))));
  no(d, /not with the client/, 'reply', 'requirements-document', 'project', 'approved', 'fine', '--by', 'Mina');
  ok(d, 'sent', 'requirements-document', 'project'); assert.match(ok(d, 'next'), /only the client can move this on/);
  no(d, /usage: reply/, 'reply', 'requirements-document', 'project', 'approved', 'fine');
  const was = fs.readFileSync(path.join(d, f)); fs.appendFileSync(path.join(d, f), 'x'); no(d, /not the text that was sent/, 'reply', 'requirements-document', 'project', 'approved', 'fine', '--by', 'Mina'); fs.writeFileSync(path.join(d, f), was);
  assert.match(ok(d, 'reply', 'requirements-document', 'project', 'changes', 'Good, but no SMS', '--by', 'Mina'), /recheck requirements-document project: Mina asked for changes/);
  no(d, /frozen. Write a new file/, 'record', 'requirements-document', 'project', f);
});

test('a change makes only later work outdated, and a check is run again, never kept', () => {
  const d = start(); until(d, 'task-breakdown');
  const out = ok(d, 'reopen', 'ui-ux-design', 'booking', 'new calendar'); assert.match(out, /feature-specification@booking/); assert.match(out, /client-ui-approval@v1/); assert.doesNotMatch(out, /requirements-document@|app-setup@/);
  ok(d, 'record', 'ui-ux-design', 'booking', file(d, text(step('ui-ux-design'))));
  no(d, /cannot be kept/, 'keep', 'ui-ux-review', 'v1', 'same'); ok(d, 'record', 'ui-ux-review', 'v1', file(d, text(step('ui-ux-review'))));
  ok(d, 'keep', 'client-ui-approval', 'v1', 'sheet is the same'); assert.match(ok(d, 'next'), /send client-ui-approval v1/, 'a kept sheet still needs a new yes');
});

test('work is not finished while something is missing', () => {
  const d = start(); until(d, 'feature-specification');
  no(d, /never mentions BOOKING-R2/, 'record', 'feature-specification', 'booking', file(d, text(step('feature-specification')).replaceAll('BOOKING-R2', '')));
  ok(d, 'record', 'feature-specification', 'booking', file(d, text(step('feature-specification')))); no(d, /no ticket files/, 'record', 'task-breakdown', 'booking', file(d, text(step('task-breakdown'))));
  until(d, 'development'); no(d, /not done yet: 01-book/, 'record', 'development', 'booking', file(d, text(step('development'))));
  until(d, 'quality-testing'); no(d, /says pass, but/, 'record', 'quality-testing', 'booking', file(d, text(step('quality-testing'), '| Q1 | BOOKING-R1 | fail |')));
  assert.match(ok(d, 'record', 'quality-testing', 'booking', file(d, text(step('quality-testing')).replace('Verdict: pass', 'Verdict: fix'))), /NEXT fix quality-testing booking/);
  ok(d, 'record', 'quality-testing', 'booking', file(d, text(step('quality-testing')))); until(d, 'production-launch');
  no(d, /no yes from the owner/, 'record', 'production-launch', 'v1', file(d, text(step('production-launch')))); no(d, /cannot be left out/, 'waive', 'production-launch', 'v1', 'later');
});

test('two features do not wait for each other, and an adopted project starts from its code', () => {
  const s = { features: ['a', 'b'], releases: [{ id: 'v1', features: ['a', 'b'] }], current: 'v1', records: {}, go: {} };
  for (const x of plan(s)) { if (x.step.id === 'feature-specification') break; s.records[`${x.step.id}@${x.scope}`] = { status: 'done', gate: 'approved' }; }
  assert.deepEqual(ready(s).map((x) => `${x.step.id} ${x.scope}`), ['feature-specification a', 'feature-specification b']);
  s.records['feature-specification@a'] = { status: 'done' }; assert.deepEqual(ready(s).map((x) => `${x.step.id} ${x.scope}`), ['feature-specification b', 'task-breakdown a']);
  assert.match(ok(start('--adopt'), 'next'), /run project-takeover project/);
});

test('a patch touches nothing that needs a decision', () => {
  assert.equal(sizeOf([], [2, 4]).size, 'patch'); assert.equal(sizeOf([], [2, 9]).size, 'full'); assert.equal(sizeOf(['data'], [1, 1]).size, 'full');
  assert.throws(() => sizeOf(['mood'], [1, 1]), /unknown reason/); assert.equal(Object.keys(TRIPS).length, 9); assert.equal(range('4-2'), null); assert.deepEqual(range('3'), [3, 3]);
  const d = start(); assert.match(ok(d, 'size', 'filter by city', '--hours', '2-4'), /C1 PATCH/); assert.match(ok(d, 'size', 'teachers see parents', '--hours', '2-4', '--trips', 'access'), /C2 FULL/);
  ok(d, 'change', 'C1', 'done', 'ticket 9'); assert.doesNotMatch(ok(d, 'status'), /C1/);
});

test('an estimate adds up ranges and finds the longest chain', () => {
  const it = (name, h, days, after) => ({ name, hours: h, days, tokens: [1, 2], lead: 'agent', confidence: 'low', assumption: 'x', after });
  assert.deepEqual(addUp([it('a', [1, 2], [1, 2]), it('b', [2, 4], [3, 5], ['a']), it('c', [1, 1], [1, 9])]), { hours: [4, 7], tokens: [3, 6], days: [4, 9], path: ['c'] });
  assert.throws(() => addUp([it('a', [1, 2], [1, 2], ['b']), it('b', [1, 2], [1, 2], ['a'])]), /wait for each other/); assert.throws(() => addUp([it('a', [2, 1], [1, 2])]), /low, high/);
});

test('a client page shows text, never runs it', () => {
  const h = page('# Hi\n<script>alert(1)</script>\n\n| A | B |\n|---|---|\n| **x** | `y` |\n\n- one\n- two', 'T"<');
  assert.doesNotMatch(h, /<script>/); assert.match(h, /<td><b>x<\/b><\/td><td><code>y<\/code>/); assert.match(h, /<ul>\n<li>one/); assert.equal(verdict('**Verdict:** pass'), 'pass'); assert.equal(verdict('no word'), '');
});

test('every step has its guide, and the guide names exactly the headings the tool asks for', () => {
  const dir = path.join(repo, 'src/skills/arc-deliver/references/steps'); const all = fs.readdirSync(dir).map((f) => f.replace('.md', '')); const read = (g) => fs.readFileSync(path.join(dir, `${g}.md`), 'utf8');
  const skill = fs.readFileSync(path.join(repo, 'src/skills/arc-deliver/SKILL.md'), 'utf8'); const flow = new Set(STEPS.map((s) => s.guide));
  for (const g of all) { assert.ok(flow.has(g) || skill.includes(`\`${g}\``), `nothing leads to ${g}`); assert.ok(read(g).split(/\s+/).length < 600, `${g} is too long`); if (g !== 'security-review') assert.match(read(g), /^\*\*Safe\*\*: \S/m, `${g} has no Safe line`); for (const [, x] of read(g).matchAll(/`([a-z-]+)\.md`/g)) assert.ok(all.includes(x) || ['lessons', 'provisioning'].includes(x), `${g} names ${x}`); }
  for (const s of [...STEPS, plan({ adopted: true, features: [], releases: [] })[0].step]) {
    const t = read(s.guide); const line = t.slice(t.search(new RegExp(`\\*\\*Record\\*\\* \`${s.id} |\\*\\*Record\\*\\*: Checked`))).split('\n').slice(0, 3).join(' ').replace(/\([^)]*\)/g, '');
    for (const h of s.heads) assert.ok(line.includes(h), `${s.guide}.md does not tell ${s.id} to write "${h}"`);
  }
});

test('all 192 practices say when, what, what not, when not, and how to prove it', () => {
  const dir = path.join(repo, 'src/skills/arcvance-engineer/references'); const skill = fs.readFileSync(path.join(repo, 'src/skills/arcvance-engineer/SKILL.md'), 'utf8'); const names = []; const shared = path.join(repo, 'src/skills/arcvance/references/engineering');
  for (const [at, f, says] of [...fs.readdirSync(dir).map((x) => [dir, x, x]), ...fs.readdirSync(shared).map((x) => [shared, x, `engineering/${x}`])]) {
    assert.ok(skill.includes(`\`${says}\``), f);
    for (const p of fs.readFileSync(path.join(at, f), 'utf8').split(/^## /m).slice(1)) { names.push(p.split('\n')[0]); for (const w of ['When', 'Do', 'Avoid', 'Security', 'Unless', 'Proof']) assert.match(p, new RegExp(`^\\*\\*${w}\\*\\* \\S`, 'm'), `${f}: ${names.at(-1)}`); }
  }
  assert.equal(names.length, 192); assert.equal(new Set(names).size, 192); for (const [s, n] of [['arcvance', 3], ['arcvance-engineer', 5], ['arcvance-system-design', 4]]) assert.ok(fs.readdirSync(path.join(repo, `skills/${s}/files/arcvance/references/engineering`)).length >= n, s);
  const stacks = fs.readdirSync(path.join(repo, 'src/skills/arcvance/references/stacks')); assert.equal(stacks.length, 10);
  for (const s of ['arcvance', 'arcvance-engineer']) for (const f of stacks) assert.ok(fs.existsSync(path.join(repo, `skills/${s}/files/arcvance/references/stacks`, f)), `${s} ${f}`);
  assert.ok(problems(step('feature-specification'), '').length >= 6);
});

test('the guard protects frozen files and asks before anything leaves the computer', () => {
  const d = start(); const f = file(d, text(step('client-brief'))); ok(d, 'record', 'client-brief', 'project', f); const g = (tool_input) => guard({ cwd: d, tool_input })?.[0] ?? null;
  assert.equal(g({ file_path: path.join(d, f) }), 'deny'); assert.equal(g({ file_path: f }), 'deny'); assert.equal(g({ file_path: path.join(d, '.arcvance/deliver/state.json') }), 'deny'); assert.equal(g({ file_path: path.join(d, 'src/a.js') }), null);
  assert.equal(g({ command: `sed -i '' s/a/b/ ${f}` }), 'deny'); assert.equal(g({ command: `cat ${f}` }), null); assert.equal(g({ command: `node "/x/deliver.mjs" record business-goals project ${f}` }), null); assert.equal(g({ command: `node "/x/deliver.mjs" status; rm ${f}` }), 'deny');
  for (const c of ['git push', 'git -C /x push origin main', 'gh pr merge 3', 'npm publish', 'vercel deploy --prod', 'wrangler deploy', 'terraform apply', 'psql -c "DROP TABLE users"']) assert.equal(g({ command: c }), 'ask', c);
  for (const c of ['git status', 'npm test', 'git commit -m "push notifications"', 'vercel env ls']) assert.equal(g({ command: c }), null, c);
  assert.equal(guard({ cwd: os.tmpdir(), tool_input: { command: 'git push' } }), null, 'silent outside a client project');
  const r = spawnSync(process.execPath, [script, 'hook'], { input: 'not json', encoding: 'utf8' }); assert.equal(r.status, 0); assert.equal(r.stdout, '');
  const head = fs.readFileSync(path.join(repo, 'skills/arcvance/SKILL.md'), 'utf8').split('\n---\n')[0]; const cmd = JSON.parse(head.match(/command: (".*deliver\.mjs.*")$/m)[1]); assert.match(head, /^  PreToolUse:$/m); assert.match(fs.readFileSync(path.join(repo, 'skills/arcvance/SKILL.md'), 'utf8'), /files\/arc-deliver\/SKILL\.md/); const push = JSON.stringify({ cwd: d, tool_input: { command: 'git push' } });
  for (const where of ['project', 'home', 'nowhere']) { const at = fs.mkdtempSync(path.join(os.tmpdir(), 'hook-')); if (where !== 'nowhere') fs.cpSync(path.join(repo, 'skills/arcvance'), path.join(at, '.claude/skills/arcvance'), { recursive: true });
    const h = spawnSync('sh', ['-c', cmd], { input: push, encoding: 'utf8', env: { ...process.env, CLAUDE_PROJECT_DIR: where === 'project' ? at : '/none', HOME: where === 'home' ? at : '/none' } }); assert.equal(h.status, 0, h.stderr); assert.equal(/"ask"/.test(h.stdout), where !== 'nowhere', where); }
});

test('keys, links that lead out and lost updates are stopped', async () => {
  const d = start(); const key = `ghp_${'a1B2c3D4e5F6'.repeat(3)}`; assert.match(fs.readFileSync(path.join(d, '.arcvance/deliver/.gitignore'), 'utf8'), /^sources\/$/m);
  no(d, /was not saved/, 'size', `use ${key}`, '--hours', '1-2'); assert.ok(!JSON.stringify(state(d)).includes(key));
  const out = path.join(os.tmpdir(), `out-${process.pid}.md`); fs.writeFileSync(out, text(step('client-brief'))); fs.symlinkSync(out, path.join(d, '.arcvance/deliver/link.md')); no(d, /is a link/, 'record', 'client-brief', 'project', '.arcvance/deliver/link.md'); fs.rmSync(path.join(d, '.arcvance/deliver/link.md'));
  const { spawn } = await import('node:child_process');
  await Promise.all(Array.from({ length: 8 }, (_, i) => new Promise((done) => { spawn(process.execPath, [script, 'size', `wish ${i}`, '--hours', '1-2'], { cwd: d, env, stdio: 'ignore' }).on('close', done); }))); assert.equal(state(d).changes.length, 8);
  until(d, 'security-review'); no(d, /cannot be left out/, 'waive', 'security-review', 'v1', 'no time');
  fs.writeFileSync(path.join(d, '.arcvance/deliver/note.txt'), `token ${key}`); const r = run(d, ['check']); assert.equal(r.status, 1); assert.match(r.stderr, /note\.txt:1/); assert.ok(!r.stderr.includes(key));
  no(d, /lies in the project's records/, 'record', 'security-review', 'v1', file(d, text(step('security-review'))));
});

test('a feature added after the approval goes back to the client', () => {
  const d = start(); until(d, 'app-setup'); ok(d, 'features', 'booking'); assert.match(ok(d, 'next'), /run app-setup/, 'nothing new, nothing outdated');
  ok(d, 'features', 'reminders'); assert.equal(state(d).records['requirements-document@project'].status, 'outdated'); assert.match(ok(d, 'next'), /NEXT run feature-requirements reminders/);
  no(d, /not due yet/, 'record', 'app-setup', 'project', file(d, text(step('app-setup'))));
});

test('code that changed after the security review does not go live', () => {
  const d = start(); const g = (...a) => assert.equal(spawnSync('git', a, { cwd: d, env: { ...env, GIT_AUTHOR_NAME: 'a', GIT_COMMITTER_NAME: 'a', GIT_AUTHOR_EMAIL: 'a@example.com', GIT_COMMITTER_EMAIL: 'a@example.com' } }).status, 0, a.join(' '));
  g('init', '-q'); fs.writeFileSync(path.join(d, 'app.js'), '1'); until(d, 'security-review');
  g('add', '-A'); g('commit', '-qm', 'one'); fs.writeFileSync(path.join(d, 'app.js'), '2'); no(d, /commit the version you reviewed/, 'record', 'security-review', 'v1', file(d, text(step('security-review'))));
  g('commit', '-qam', 'two'); until(d, 'production-launch'); fs.writeFileSync(path.join(d, 'README.md'), 'words'); fs.writeFileSync(path.join(d, 'late.js'), '3');
  no(d, /1 product file changed after the security review \(late\.js\)/, 'go', 'v1', 'Yes'); fs.rmSync(path.join(d, 'late.js')); ok(d, 'go', 'v1', 'Yes');
  fs.writeFileSync(path.join(d, 'app.js'), '4'); g('commit', '-qam', 'three'); no(d, /changed after the security review/, 'record', 'production-launch', 'v1', file(d, text(step('production-launch'))));
});

test('your own product: no client is asked for, and the owner approves', () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'own-')); assert.match(ok(d, 'init', 'Busbar stock'), /your own product, you approve[\s\S]*NEXT run client-brief/); assert.equal(until(d, 'delivery-roadmap').step.id, 'delivery-roadmap');
  assert.equal(state(d).records['requirements-document@project'].gate, 'approved'); assert.match(ok(d, 'client', 'Shah Metals'), /./); assert.match(ok(d, 'status'), /for Shah Metals/);
  const e = fs.mkdtempSync(path.join(os.tmpdir(), 'own-')); ok(e, 'init', 'Busbar stock'); until(e, 'requirements-document'); ok(e, 'record', 'requirements-document', 'project', file(e, text(step('requirements-document')))); assert.match(ok(e, 'next'), /approve requirements-document project: show the owner/); assert.doesNotMatch(ok(e, 'next'), /sent it/);
  ok(e, 'reply', 'requirements-document', 'project', 'approved', 'Yes, build it', '--by', 'owner'); assert.match(ok(e, 'next'), /run delivery-roadmap/);
});

test('/arcvance builds at once: no setup question, no market check unless asked', () => {
  const read = (f) => fs.readFileSync(path.join(repo, 'src/skills', f), 'utf8'); assert.match(read('arcvance/SKILL.md'), /Build it: the usual way, for every product[\s\S]*No setup questions, no market research/); assert.match(read('arc-deliver/SKILL.md'), /Ask nothing about setup/);
  assert.match(read('arc-deliver/references/steps/project-setup.md'), /No question is asked/); assert.doesNotMatch(read('arc-setup/SKILL.md'), /Ask S1 and S2/);
});

test('the steps can be listed before a project exists', () => {
  const out = ok(fs.mkdtempSync(path.join(os.tmpdir(), 'none-')), 'steps'); assert.equal(out.trim().split('\n').length, STEPS.length); assert.match(out, /requirements-document \(per project, client approves\)/); assert.match(out, /test-cases \(per feature, not in a small job\)/);
});

test('a small job is shorter, and keeps every approval and check that protects people', () => {
  const d = start('--small'); assert.equal(until(d), null); assert.match(ok(d, 'trace'), /every requirement is complete/); assert.equal(STEPS.length - FULL_ONLY.size, 21);
  for (const x of STEPS.filter((y) => y.gate || y.go || ['code-review', 'quality-testing', 'data-privacy', 'security-review'].includes(y.id))) assert.ok(!FULL_ONLY.has(x.id) && state(d).records[`${x.id}@${x.per === 'project' ? 'project' : x.per === 'release' ? 'v1' : 'booking'}`], x.id);
  assert.match(ok(d, 'mode', 'full'), /run product-structure/);
});
