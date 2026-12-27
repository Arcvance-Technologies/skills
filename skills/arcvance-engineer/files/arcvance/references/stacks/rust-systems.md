# Rust

**Write**
- Let types carry the rules: a newtype for each id and unit, an enum for states, a checked constructor. What compiles should be allowed.
- Libraries return a typed error (`thiserror`), applications add context (`anyhow`). `?` over `match`. `unwrap` only in tests; elsewhere `expect` with the reason why it cannot fail.
- Borrow in parameters (`&str`, `&[T]`), own in structs. A `clone` to please the compiler is a question about who owns this; sometimes it is the right, cheap answer: decide it.
- Iterators where they read well, a loop where it is clearer. No `collect` only to iterate again.
- `match` names each case; no `_` over your own enums, so that a new case shows every place.
- Traits for real variation. Generics where speed counts, `dyn` where size or simplicity does.
- Async: never block the runtime (`spawn_blocking` for heavy or sync work); hold no std lock over an `.await`; know what happens when a future is dropped halfway, above all in `select!`; timeouts outside; keep the handle of a task.
- `unsafe`: only with measured need, as small as possible, behind a safe function, with a `// SAFETY:` comment for each condition, and Miri in the pipeline.
- Numbers: `as` cuts silently, use `try_from`; `checked_` or `saturating_` where input decides.

**Test**: units beside the code, the public side in `tests/`, examples in the docs that run, `proptest` for rules such as "read back what was written". `Result` as the test's return.

**Safe**: parameters in SQL; limits on what is read and deserialized; secrets wrapped so `Debug` does not print them; few features, few dependencies.

**Packages**: `--locked` in the pipeline; `build.rs` and procedural macros run on your machine: look at them; `cargo deny` for sources, licences and notices.

**Check**: `cargo fmt --check` · `cargo clippy --all-targets --all-features -- -D warnings` · `cargo test --all-features` · `cargo doc` without warnings · `cargo audit` or `cargo deny check`. Lockfile committed for applications.

**Review for**: indexing that can panic · `unwrap` on input · `let _ =` on a `Result` · `Rc<RefCell>` or `Arc<Mutex>` as a way around design · a lock held too long · a public type that ties users to a dependency's version · `#[allow]` with no reason · a feature that takes something away when switched on.
