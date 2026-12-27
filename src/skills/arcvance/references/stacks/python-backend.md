# Python and FastAPI

Python version and tools (`uv`, `poetry`, `pip`) come from the project. Django has its own ways; this page does not cover them.

**Write**
- Types on every public function, checked in strict mode. `X | None` is handled, not hoped away. Small frozen dataclasses for inside, Pydantic models at the edge.
- One schema for what comes in, another for what goes out: this is how password hashes stay inside.
- Never a mutable default argument. `with` for everything that must be closed. `pathlib`, f-strings, comprehensions as long as they are read in one go.
- Catch the exact exception, near where something can be done, and keep the cause: `raise X from err`. No bare `except`. `assert` is not for checking input.
- `async` only down to the bottom: one blocking call (`requests`, a sync driver, heavy calculation) stops everybody. Sync route functions run in a thread pool and are often the honest choice. Timeouts on every call. A task group rather than loose tasks; keep a reference to a background task.
- FastAPI: thin routes, dependencies for session, user and permission, declared response model, one session per request, errors mapped in one place. Work that must not be lost belongs in a queue, not in `BackgroundTasks`.
- `Decimal` for money, from a string. Times with a time zone.
- Settings in one checked object at start.

**Test** with `pytest`: plain asserts, small fixtures, `parametrize` for tables of cases, the API through its test client with a real database rolled back after each test. Patch where a name is used, not where it is defined.

**Safe**: parameters in SQL, also in `text()`; no `pickle`, `eval` or `yaml.load` on foreign data; `subprocess` with a list, no shell; paths resolved and inside their folder; a check on addresses fetched for users; `secrets`, not `random`, for tokens.

**Packages**: install from the lockfile (`uv sync --locked`, or `pip` with `--require-hashes`); only wheels where possible, since building from source runs foreign code; beware of look-alike names.

**Check**: `ruff check` · `ruff format --check` · `mypy` or `pyright` · `pytest -q` · `pip-audit`. Installed from the lockfile.

**Review for**: a sync call inside `async def` · lazy loading in a loop · a session shared between tasks · late binding in a closure in a loop · naive dates · `except Exception: pass` · a check before a write without a constraint behind it · imports with side effects.
