# Service Catalog

`````markdown
This document lists the canonical service modules and legacy variants found in the codebase.

- `app/services/auth.service.js` - canonical authentication and password recovery API
- `app/services/userService.js`
- `app/services/postService.js`
- `app/services/group.service.js` - canonical group API used by group screens
- `app/services/user.service.js` - canonical legacy-compatible user/group/friend API
- `app/services/post.service.js` - canonical legacy-compatible post/comment/reaction API
- `app/services/messageService.js`
- `app/services/notificationService.js`
- `app/services/websocketClient.js`

Legacy / duplicate files (do not import new code from here; gradually migrate):

- `app/services/auth.service.js` (class-based legacy implementation)
- `app/services/old/*` - older code snapshots

Compatibility note

- We've added `app/services/index.js` as a central aggregator. It exports `authService` (canonical) and also `authServiceLegacy` which re-exports the legacy `auth.service.js` so existing imports don't break immediately.

Migration guidance:

- Prefer `import { authService } from 'app/services'` to keep imports consistent.
- Replace incremental imports from `auth.service` to `authService` in focused PRs. Use the legacy alias while migrating:

````javascript
// before
import AuthService from '../services/auth.service';

// temporary during migration
import { authServiceLegacy } from '../services';

// after migration
import { authService } from '../services';

```text

When updating a legacy file, create a small PR that replaces local imports gradually and run CI.
- `app/services/auth.service.js` - canonical authentication and password recovery API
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

```text
````
`````

```

```
