# Go

**Write**
- Handle each error once: add context and return it (`fmt.Errorf("load order %s: %w", id, err)`), or log it and deal with it. Not both. `errors.Is` and `errors.As`, no comparing of text.
- `ctx context.Context` is the first parameter of anything that waits; never kept in a struct; its end is obeyed.
- **Know how each goroutine ends** before you start it. `errgroup` with a limit for work side by side. Whoever sends closes the channel. A mutex for state, a channel for handing over.
- Interfaces are small and belong to the one who uses them. Take interfaces, return concrete types. No interface for one implementation "for later".
- Useful zero values; a constructor only when something must be true. `internal/` for what is nobody's business. Packages named after what they offer, never `utils`.
- `defer` the close right after the check; not in a long loop; look at the close error when writing.
- `http.Client` with a timeout, one shared; body closed and read to the end. A server with read, write and idle limits, and a clean shutdown.
- Early returns, the main path at the left edge. A pointer only to change something or because it is big; one kind of receiver per type.
- `nil` surprises: a nil pointer inside an interface is not nil; writing to a nil map panics; `append` may share memory with its source.

**Test**: tables with named cases and `t.Run`; `t.Helper`, `t.Cleanup`, `t.TempDir`; `httptest` for HTTP; a real database; a fuzz test for anything that parses. No sleeping: wait for an event.

**Safe**: parameters in SQL; `html/template`, not `text/template`, for pages; `crypto/rand`; `os.Root` or a clean path check for files named by users; body size limited with `http.MaxBytesReader`; `exec.Command` without a shell.

**Packages**: `go.sum` is committed and the checksum database stays on; `govulncheck` says whether you really call the weak part; read a new module before `go get`.

**Check**: `gofmt -l .` prints nothing · `go vet ./...` · `staticcheck` or the project's `golangci-lint` · `go test -race ./...` · `govulncheck ./...` · `go mod tidy` changes nothing.

**Review for**: an ignored error · a goroutine that can hang forever · a shared map without a lock · a loop query · a context from the background in the middle of a request · panic as error handling · exported names without need or comment · a transaction without a deferred rollback.
