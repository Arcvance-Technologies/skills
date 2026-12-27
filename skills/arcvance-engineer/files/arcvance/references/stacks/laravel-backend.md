# Laravel and PHP

The versions in `composer.lock` decide. The framework's way first: before you write a helper, look whether Laravel has it.

**Write**
- Routes to a small controller. Checking in a Form Request, permission in a Policy, the work in an action or service once it is more than a few lines, the shape of the answer in an API Resource. No layer that only passes on.
- Types on parameters, returns and properties; backed enums cast in the model; `readonly` data objects between layers.
- **Eloquent**: `Model::preventLazyLoading()` outside production finds N+1 while you work; `with()` for relations, `withCount` for numbers, only the columns needed. Large sets with `chunkById` or `lazyById`. Rules that must hold are also in the database: unique index, foreign key.
- Only `$request->validated()` goes into a model. `$fillable` never holds a role, price or owner.
- Several writes in `DB::transaction`; jobs and mails that belong to it go out after the commit. `lockForUpdate` when two may want the same.
- **Jobs run twice one day**: they must be able to. Pass ids, not whole models; set tries, backoff and timeout (shorter than the queue's `retry_after`); fill in `failed()`.
- `config()` in code, `env()` only in config files: after `config:cache` it gives null elsewhere.
- Events for what others may want to know; not to hide the main step.

**Test** with Pest or PHPUnit, whichever is there: feature tests through HTTP, factories with named states, the database in use in production (SQLite forgives too much), `Queue::fake`, `Mail::fake`, `Http::preventStrayRequests()`. For each route: guest, wrong user, right user, bad input.

**Safe**: `{!! !!}` only for text you cleaned; bindings in every `raw` query; `authorize` on each action, also for nested records; uploads checked by content, stored privately under a new name; signed links; rate limits at sign-in; `APP_DEBUG=false` live.

**Packages**: `composer install`, never `update`, on servers; `allow-plugins` lists each one by name; `--no-dev` live, so that debug tools are not there.

**Check**: `vendor/bin/pint --test` · `phpstan` or Larastan at the project's level · tests · `composer audit` · `migrate` and back on a copy.

**Review for**: a query in Blade · `Model::all()` · a migration that locks a big table or edits an old one · a missing index for a foreign key or filter · logic in a model event nobody sees · a cache without expiry or with the wrong user's data · a time zone guessed.
