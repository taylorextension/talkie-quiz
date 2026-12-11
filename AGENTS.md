# Talkie — agent operating instructions

## Scope and source

- Repository: `taylorextension/talkie-quiz`.
- Read `docs/CHECKPOINT.md`, `docs/WORKFLOW.md` and `CONTRIBUTING.md` before changes.
- Write messages and reports to Junio in plain Brazilian Portuguese.
- Follow Junio's current authorization and global operating instructions.
- GitHub is the persistent source record. Each component keeps a separate repository.
- Task base and PR target: `origin/main` and `main`. Use the component publication record below; historical repositories are not the mobile source.
- Read docs/PRODUCTION.md for verified publication evidence and limits. Main is the reconciled source for the identified component. A new release still requires Junio's authorization.

## Task procedure

1. Read the latest checkpoint and inspect open PRs.
2. Inspect Git status, the branch and existing changes.
3. Preserve unrelated changes in their original checkout. Use a separate clean checkout when necessary.
4. Fetch origin and create one task branch from origin/main.
5. Use feat/, fix/, chore/, docs/, refactor/, test/ or ops/ and a short lowercase name.
6. Claim the affected area in docs/CHECKPOINT.md before editing.
7. Map affected consumers, old app versions, retries and recovery before material changes.
8. Run the checks appropriate to the change. Use fictitious data and isolated services.
9. Review the staged diff for secrets, customer data, large binaries and unintended files.
10. Commit only task files. Push the branch and open one described PR for this repository.
11. Read CI for the final revision. Update the checkpoint and leave a clean task checkout.

## Controls

- Do not rewrite published history, force-push main, delete work or combine experimental versions.
- Do not copy environment files, credentials, recordings, customer exports or operational logs into Git.
- Repository governance checks do not replace product tests, type checks, builds or production readback.
- Product changes require a reviewed scripts/verify-product.sh with relevant offline checks. Never disable a failing check.
- Tests must not use production users, live messaging, microphones or paid providers.
- Release, data changes, messages, purchases and permission changes require applicable authorization.
- Merge new production behavior only when the authorized release will proceed. The 2026-12-11 reconciliation records already-published code without a new release.
- Before a release, verify the exact target, clean main revision, passed checks and rollback.
- After a release, read the provider state, verify behavior, tag the commit and record evidence.
- Keep Implemented, Tested, Released, Verified in production, Resolved and Blocked distinct.

## Commits

Use a subject of at most 72 characters: `<type>(<area>): <imperative summary>`.
Include `Why:` and `Verified:` in the body.
