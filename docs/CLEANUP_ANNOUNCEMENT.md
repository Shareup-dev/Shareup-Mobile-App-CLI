# Repo History Rewrite — Announcement Template

Date: 2025-12-22

Summary

- We removed large legacy files and cleaned repository history to reduce clone size and avoid accidental reintroduction of old patches.

What changed (short)

- `react-native-0.82.1.tgz` removed from repository HEAD and history.
- `patches/react-native+0.82.1.patch` and `patches/react-native_jest_mock.js` removed from HEAD and history.
- A backup branch `backup/dev-before-history-rewrite` was created and pushed (contains original history).
- `docs/CLEANUP_HISTORY.md` added with details and recovery instructions.

Required action for all contributors

1. If you have no local uncommitted work (recommended):

```bash
git fetch origin --prune
git switch dev
git reset --hard origin/dev
```

2. If you have local uncommitted changes you want to keep:

```bash
git stash push -m "wip-before-rewrite"
git fetch origin
git switch dev
git reset --hard origin/dev
git stash pop
```

3. If you have local commits not pushed to origin:

- Create patches or a branch and reapply after resetting to new `origin/dev` (see `docs/CLEANUP_HISTORY.md`).

## Announcement text (copy to Slack/Email)

Team — FYI: I cleaned up the repo history to remove large legacy files that were causing install/build friction. Please follow the steps in `docs/CLEANUP_HISTORY.md` to update your local clones. A backup branch `backup/dev-before-history-rewrite` exists if you need to recover anything.

## If you run into issues, ping @repo-owner or reply here with the failing command/output and I'll help.

Notes for maintainers

- Check CI caches and clear if needed.
- Verify tags and release processes if you rely on specific tag SHAs.

Additional maintainer actions (recommended)

- A backup branch `backup/dev-before-purge` was created before the final purge and pushed to origin; keep it for recovery if needed.
- Clear GitHub Actions caches for the repo (Settings → Actions → Runners → Clear caches) or rotate cache keys in workflows to ensure CI runners do a fresh build.
- If you use self-hosted runners, remove any workspace-level `android/app/.cxx` or `.gradle` caches from the runner hosts.
- Recommended command to ensure local clones are fully clean (reclone):

```bash
git clone https://github.com/Shareup-dev/Shareup-Mobile-App-CLI.git
cd Shareup-Mobile-App-CLI
git switch dev
```
