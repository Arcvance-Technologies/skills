# Docker and container delivery

**Image**
- Several stages: build with tools, ship without. A small base with a pinned version, better a digest that a bot renews.
- Copy the lockfiles, install, then copy the code: the cache lives from this order. `.dockerignore` with `.git`, `.env`, `node_modules`, tests.
- An own user, not root. File system read-only where possible, no added rights, no docker socket.
- `CMD ["node", "server.js"]` as a list, so that the stop signal arrives; a small init if child processes are started.
- **No secret** in `ARG`, `ENV` or a layer: a later delete does not remove it. For the build `RUN --mount=type=secret`, at run time from outside.
- The same image through all environments; only settings differ. Tagged with the commit, never deployed as `latest`.

**On your own computer**: Compose with a health check on the database and `depends_on: condition: service_healthy`; named volumes for data; ports only on `127.0.0.1`; one command to start with sample data. The `version:` key is no longer needed.

**Running**
- Two questions, two addresses: *ready* (may I get requests? dependencies count) and *alive* (should I be restarted? never depends on the database, or one outage restarts everything).
- Limits for memory and CPU, and a runtime that knows them. Logs to stdout. Nothing important on the container's disk.
- Stop: take no new work, finish, end within the time allowed.
- New version: a few at a time, or beside the old one and switch over; the database works with both; back means the earlier digest, and that was tried.

**Packages**: base images by digest from known makers, built again weekly for repairs, with a list of parts (SBOM) and a signature that is checked before running.

**Check**: `docker build` from empty cache · `hadolint` · a scan (`trivy` or `docker scout`) with high and critical read · `docker history` shows no secret · start it, call both addresses, `docker stop` ends it in seconds · `docker compose config` · the size compared with before.

**Review for**: `COPY . .` before installing · root · a floating tag · `apt-get` without cleaning up in the same layer · a health check with a tool that is not in the image · data without a volume · a port open to the world · a migration in every container's start, run by five at once · `restart: always` hiding a crash.
