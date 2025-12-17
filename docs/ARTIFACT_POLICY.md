# Artifact Policy

This document outlines recommended approaches to store and share large build artifacts such as APKs and AABs.

Options:

- Keep artifact in repository (current):
  - Pros: Simple, discoverable in repo, no extra infra required.
  - Cons: Bloats repository, increases clone/fetch times.

- Use GitHub Releases (recommended for debug APKs):
  - Pros: Easy to attach artifacts to a release, discoverable, served by GitHub.
  - Cons: Manual unless CI uploads automatically. Limited to repo owners/maintainers for publishing.

- Use Git LFS:
  - Pros: Keeps repo history small while tracking large files.
  - Cons: Requires Git LFS setup for all contributors; storage/bandwidth quotas apply.

- Use external object storage (S3 / GCS / Azure Blob):
  - Pros: Scalable, programmatic; integrates with CI to upload artifacts automatically.
  - Cons: Requires cloud credentials and lifecycle management.

Recommendations:

1. For short-term debugging, use GitHub Release + release asset (already used here).
2. For longer-term CI artifacts, configure CI to build and upload artifacts to a storage bucket and publish a release with the link.
3. Avoid committing large binaries to the repository mainline long-term; consider moving `artifacts/` files to LFS or external storage.

Example CI flow:

- Build debug APK in CI
- Upload APK to S3/GCS
- Create GitHub Release (or update release) with presigned download link
- Keep a small pointer file in repo (e.g., `artifacts/README.md`) with the public link and checksum

