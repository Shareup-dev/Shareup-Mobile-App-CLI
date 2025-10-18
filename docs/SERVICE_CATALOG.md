```markdown
# Service Catalog

This document lists the canonical service modules and legacy variants found in the codebase.

Canonical services (prefer these):
- `app/services/authService.js` - modern axios-based auth wrappers
- `app/services/userService.js`
- `app/services/postService.js`
- `app/services/messageService.js`
- `app/services/notificationService.js`
- `app/services/websocketClient.js`

Legacy / duplicate files (do not import new code from here; gradually migrate):
- `app/services/auth.service.js` (class-based legacy implementation)
- `app/services/old/*` - older code snapshots

Migration guidance:
- Prefer `import { authService } from 'app/services'` to keep imports consistent.
- When updating a legacy file, create a small PR that replaces local imports gradually and run CI.

```
