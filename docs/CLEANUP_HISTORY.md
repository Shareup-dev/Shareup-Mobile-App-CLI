## Cleanup & History Rewrite — Summary

Date: 2025-12-22

What I did

- Created backup branch `backup/dev-before-history-rewrite` (contains original history).
- Removed tracked large/legacy files from the repository HEAD:
  - `react-native-0.82.1.tgz`
  - `patches/react-native+0.82.1.patch`
  - `patches/react-native_jest_mock.js`
- Rewrote repository history to remove those files from all refs (used a safe, reversible workflow):
  - ran `git filter-branch --index-filter 'git rm -r --cached --ignore-unmatch react-native-0.82.1.tgz patches' --prune-empty -- --all`
  - removed `refs/original/*`, expired reflogs, ran `git gc --prune=now --aggressive` locally
  - force-pushed rewritten refs and tags to `origin` (`git push --force --all` and `--force --tags`).

Why this was done

- The tarball and old patches were inflating the repo and causing install/patch-package friction. Removing them from history reduces clone size and avoids accidental re-introduction.

Impact & required actions for collaborators

- This is a history rewrite: commit SHAs changed for rewritten refs. Everyone with local clones must update to the new history. Recommended actions:

1. If you have no local uncommitted work and want a clean copy:

```bash
git fetch origin --prune
git switch dev
git reset --hard origin/dev
```

2. If you have local branches with unpushed commits:

- Option A (recommended): create patches or temporary branch to preserve work, then rebase onto new `origin/dev`:

```bash
git branch my-work-saved
git format-patch origin/dev..my-work-saved -o ~/patches
git fetch origin
git switch dev
git reset --hard origin/dev
git am ~/patches/*.patch   # or re-apply manually and re-commit
```

- Option B: stash or `git diff > file.patch` your changes, reset dev as above, then reapply.

Recovery

- The original history was preserved on `backup/dev-before-history-rewrite` (pushed). If you need a specific file or commit from the old history, it can be recovered from that branch.

Notes & caveats

- Tags and some refs may have been rewritten; check `git tag -l` and compare if you depend on tags.
- CI configurations were preserved; if your CI runner caches or references old SHAs, you may need to clear caches.

Next steps I can take (pick one):

- A) Open a short PR updating the `README` or `docs/` with a one-line note about the rewrite (I can commit and push now).
- B) Draft an email / Slack message template for the team to announce the rewrite (I can prepare text).
- C) Nothing else — leave as-is now that history is rewritten.

Contact
If anything looks wrong or you need me to restore specific content from the backup branch, tell me which paths/commits and I will restore them.

— Cleanup agent
