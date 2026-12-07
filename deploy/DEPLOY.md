# DemoCentral: deployment guide (test server, port 8232)

This is the **revamped** DemoCentral (Next.js 16 + Payload CMS 3 + Postgres 16), running as a **test** on server2.
The live site **democentral.ai** is hosted elsewhere, behind Cloudflare. Nothing here touches it.

| Item | Value |
|---|---|
| Server | `server2` (SSH alias), `139.99.62.133`, user `aniket-TED` |
| Folder | `~/democentral` (a copy of this repo) |
| URL | site `http://139.99.62.133:8232/`, CMS `http://139.99.62.133:8232/admin` |
| Containers | `democentral` (app, port 8232 → 3000) and `democentral-db` (Postgres, **no public port**) |
| Compose project | `democentral` (`deploy/docker-compose.yml`), private network `democentral_internal` on `10.102.0.0/24` |
| Data | Docker volumes `democentral_pgdata` (database) and `democentral_media` (uploads from /admin) |
| Settings / secrets | `~/democentral/deploy/.env` (mode 600, created by `deploy/make-env.sh`, never committed) |
| Limits | app 1 CPU / 1 GB, database 0.5 CPU / 512 MB, build 2 CPUs / 3 GB |

> **Shared server: about 90 other containers.** Only run commands inside `~/democentral`, always with
> `-f deploy/docker-compose.yml`, and name the `democentral*` containers, volumes and image explicitly. Never run
> `docker system prune`, `docker volume prune` or `docker image prune -a`. Never change `/etc/docker/daemon.json`
> or the shared nginx.

## How it is built
`deploy/build.sh` does everything, in the same order every time:
1. Starts the database (`db`) and waits until it is healthy.
2. Runs `pnpm install`, `payload migrate` and `next build` in a throw-away `node:22-alpine` container,
   **capped at 2 CPUs / 3 GB**, attached to the private network. `payload migrate` applies any pending
   **database migrations** (`src/migrations`) once, before the build. The build reads the CMS, and its parallel
   workers would otherwise all try to apply the same migration at once. (`prodMigrations` in `src/payload.config.ts`
   is a safety net that also applies them when the app starts.) pnpm is pinned to 10.34.9, because pnpm 12 refuses this project.
3. Copies the standalone output into a small runtime image (`deploy/Dockerfile`, `democentral:latest`) and starts `app`.
4. With `--seed`, it imports the demos from `src/data/demos.ts`. This is safe to repeat: existing slugs are skipped,
   and live demos without "clearance confirmed" are saved as drafts.

`node_modules` and `.next` stay in `~/democentral` between builds, which speeds up redeploys.

---

## 1. Fresh deploy
On your laptop, from the repo root, package the tracked files (this never includes `.env`):
```bash
git ls-files -z | tar --null -czf democentral.tar.gz -T -
scp democentral.tar.gz server2:~/
```
On the server:
```bash
ssh server2
# checks: port free (prints nothing), names free
ss -ltn '( sport = :8232 )' | grep LISTEN
docker ps -a --format '{{.Names}}' | grep -E '^democentral(-db)?$' || echo "names free"
docker network inspect $(docker network ls -q) --format '{{range .IPAM.Config}}{{.Subnet}} {{end}}' | tr ' ' '\n' | grep '^10\.102\.' || echo "subnet free"

mkdir ~/democentral && tar -xzf ~/democentral.tar.gz -C ~/democentral && rm ~/democentral.tar.gz
cd ~/democentral
sh deploy/make-env.sh http://139.99.62.133:8232 8232     # random DB password + Payload secrets
sh deploy/build.sh --seed                                  # about 5–10 min
```
Then open `/admin` and create the **first admin user** with the "Create first user" form. Do it straight away,
because until then anyone who opens `/admin` could create that first account.

## 2. Redeploy (after code changes)
Back up first (section 4), then:
```bash
# laptop
git ls-files -z | tar --null -czf democentral.tar.gz -T -  &&  scp democentral.tar.gz server2:~/
# server
cd ~/democentral && tar -xzf ~/democentral.tar.gz && rm ~/democentral.tar.gz && sh deploy/build.sh
```
`deploy/.env`, the database and uploaded media are kept. Add `--seed` to pick up new demos added to `src/data/demos.ts`.

### Changed collections or fields? Create a migration first
Production never changes the database schema by itself. After changing a collection or field locally, run:
```bash
pnpm payload migrate:create <short-name>      # writes src/migrations/<date>_<name>.ts and updates index.ts
```
Commit `src/migrations` and redeploy: the build applies the migration. Without a migration, the new fields don't
exist in production, and pages using them fail.
(Locally, `pnpm dev` still uses Payload's dev "push" mode. Use a fresh local database, or let Payload warn you,
before running `pnpm payload migrate` against a database that was pushed in dev.)

### Change port or public URL
Edit `DEMOCENTRAL_PORT` and/or `NEXT_PUBLIC_SERVER_URL` in `deploy/.env`, then run `sh deploy/build.sh`. A rebuild is
needed because the URL is built into the site. **Never change `DB_PASSWORD`**: the database keeps the password it was
created with.

## 3. Status, logs, restart
```bash
cd ~/democentral
docker compose -f deploy/docker-compose.yml ps
docker logs --tail 100 democentral          # app
docker logs --tail 50 democentral-db        # database
docker stats --no-stream democentral democentral-db
docker compose -f deploy/docker-compose.yml restart app
```

## 4. Backup and restore the database
```bash
cd ~/democentral
# backup (custom format, compressed)
docker exec democentral-db pg_dump -U democentral -d democentral -Fc > ~/democentral-db-$(date +%Y%m%d-%H%M).dump
# media uploads
docker run --rm -v democentral_media:/m -v ~/:/out alpine tar -czf /out/democentral-media-$(date +%Y%m%d).tgz -C /m .

# restore (replaces the current content)
docker exec -i democentral-db pg_restore -U democentral -d democentral --clean --if-exists < ~/democentral-db-YYYYMMDD-HHMM.dump
docker compose -f deploy/docker-compose.yml restart app
```

## 5. Safe removal (only this project)
```bash
ssh server2 && cd ~/democentral
# 1. final backups (section 4): the next steps delete the data
docker exec democentral-db pg_dump -U democentral -d democentral -Fc > ~/democentral-db-final.dump
# 2. stop and remove ONLY this project's containers and network
docker compose -f deploy/docker-compose.yml down
# 3. delete ONLY this project's volumes (database + media) and image, named explicitly
docker volume rm democentral_pgdata democentral_media
docker image rm democentral:latest
# 4. remove the folder (contains deploy/.env with the secrets)
cd ~ && rm -rf ~/democentral
# 5. confirm
docker ps -a --format '{{.Names}}' | grep -E '^democentral' || echo "containers gone"
docker volume ls --format '{{.Name}}' | grep '^democentral_' || echo "volumes gone"
ss -ltn '( sport = :8232 )' | grep LISTEN || echo "port 8232 free"
```
Leave the shared base images (`node:22-alpine`, `postgres:16-alpine`): other projects use them too.

## 6. Troubleshooting
| Symptom | Cause / fix |
|---|---|
| `all predefined address pools have been fully subnetted` | The server's automatic Docker networks are used up. The compose file sets an explicit subnet (`10.102.0.0/24`, override with `DEMOCENTRAL_SUBNET` in `deploy/.env`). Choose another unused `/24` if this one is taken. |
| `ERR_PNPM_UNSUPPORTED_ENGINE ... pnpm 12` | Corepack picked a pnpm the project doesn't allow. `build.sh` pins `pnpm@10.34.9`; keep it. |
| Build killed / out of memory | Raise `--memory` in `run_node` (`deploy/build.sh`) to 4g, but no more than the server can spare. |
| Build fails with `duplicate key value violates unique constraint "pg_type_typname_nsp_index"` | Several build workers ran a migration at once. `build.sh` runs `payload migrate` before `next build` to prevent this; check that line is still there, then rerun. |
| `cannot connect to Postgres` during build | The `db` container isn't healthy: `docker logs democentral-db`. |
| Homepage shows no demo cards | Run `sh deploy/build.sh --seed`, then publish drafts in /admin (live demos need "clearance confirmed"). |
| Images uploaded in /admin don't show | Check that the `democentral_media` volume is mounted (`docker inspect democentral`) and that `NEXT_PUBLIC_SERVER_URL` matches the URL you use. |
