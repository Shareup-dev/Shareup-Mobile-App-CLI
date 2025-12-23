# Cleanup summary

This branch `cleanup/js-2022-restore` was created from `rebuild/from-20220621` (the working 2022 Feb-Jul frontend snapshot).

Actions performed automatically:

- Created a backup branch of `main`: `backup/pre-clean-main-$(date +%Y%m%d%H%M%S)`
- Generated file list of items present in `main` but not in this branch: `cleanup/dry_remove_list.txt` (count: $(wc -l < cleanup/dry_remove_list.txt))
- Created a tarball backup of those files: `/tmp/shareup-backup-$(date +%Y%m%d%H%M%S).tar.gz`

Next steps:

- Review `cleanup/dry_remove_list.txt` and `/tmp/shareup-backup-*.tar.gz`.
- If you want these deletions applied to `main`, we can either:
  - Open a PR from this cleaned branch to `dev`/`main`, or
  - Rewrite history and permanently remove files from the repo (destructive).

