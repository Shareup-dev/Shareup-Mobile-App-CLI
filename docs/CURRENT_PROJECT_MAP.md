# ShareUp - Current Project Map

This document describes the repository as currently implemented. Counts and structure should
be regenerated as the project changes.

## Observed inventory

| Area | Current observed size |
|---|---:|
| Screen files | 68 |
| Component source files | 133 |
| Navigation files | 14 |
| Service files | 26 |
| Redux files | 19 |
| Context files | 4 |
| Hook files | 9 |
| Application JS/TS source files | 290 |
| Images in `app/assets` | 108 |

The application is primarily JavaScript: 285 JS files and 5 TS files were observed.
Some architecture documents contain older and conflicting totals, so those totals are not
authoritative.

## Runtime map

```mermaid
flowchart TB
    Root[App entry] --> Auth[Authentication]
    Root --> Home[Authenticated application]

    Auth --> AuthNav[AuthNavigator]
    AuthNav --> Login
    AuthNav --> Signup
    AuthNav --> PasswordReset

    Home --> RootTabs[Bottom tabs]
    RootTabs --> FeedModule[Feed/Reels/Stories]
    RootTabs --> GroupsModule[Groups]
    RootTabs --> AddPostModule[Create post/reel/story]
    RootTabs --> ActivityModule[Activity]
    RootTabs --> AccountModule[Account/drawer]

    Home --> ChatModule[Messages and chat]
    Home --> SocialModule[Friends/profile/search]
    Home --> CommerceModule[Swap, shipping, checkout]
    Home --> SettingsModule[Settings/account]

    FeedModule --> Screens[Feature screens]
    GroupsModule --> Screens
    ChatModule --> Screens
    SocialModule --> Screens
    CommerceModule --> Screens
    SettingsModule --> Screens

    Screens --> Components[Reusable components]
    Screens --> Redux[Redux Toolkit]
    Screens --> Services[Feature services]
    Screens --> Contexts[Real-time contexts]

    Services --> AuthAxios[authAxios/chatAxios]
    AuthAxios --> Backend[REST backend]
    Services --> Socket[websocketClient]
    Socket --> Realtime[Realtime backend]
```

## Feature map

```mermaid
flowchart LR
    subgraph Identity
        Auth[Login/signup/reset]
        Profile[Profile/account/settings]
    end

    subgraph Social
        Feed[Feed/posts/comments]
        Stories[Stories]
        Reels[Reels]
        Friends[Friends/followers]
        Groups[Groups]
        Search[Search]
    end

    subgraph Communication
        Messages[Conversations]
        Chat[Chat room]
        Notifications[Notifications/activity]
    end

    subgraph Commerce
        Swap[Swap listings]
        Order[Shipping/checkout]
    end

    Auth --> Feed
    Profile --> Social
    Social --> Messages
    Social --> Notifications
    Social --> Commerce
```

## Proposed safe separation

The goal is feature/domain separation, not a visual rewrite.

1. Keep existing paths and exports available while new feature boundaries are introduced.
2. Move or re-export code rather than changing UI structure in the same step.
3. Split mixed screens by extracting hooks, adapters, and presentational pieces.
4. Consolidate duplicate services only after contract tests demonstrate equivalence.
5. Consolidate Redux slices only after read/write behavior and navigation dependencies are mapped.
6. Preserve route names, component props, styles, assets, and native configuration unless a
   separately approved behavioral change requires it.

Recommended target structure:

```text
app/
  features/
    auth/
    feed/
    stories/
    reels/
    social/
    groups/
    messaging/
    notifications/
    commerce/
    profile/
  shared/
    components/
    api/
    hooks/
    config/
    assets/
  navigation/
```

This should be implemented incrementally. Existing `screens`, `components`, `services`, and
`redux` directories can remain as compatibility/bridge directories during migration.

## Visual safety process

No refactor should begin from "looks approximately right". Required gates:

1. Capture a written and automated baseline for critical flows on a chosen Android/iOS device
   profile.
2. Record route, primary interaction, screenshot, and expected result for each critical flow.
3. Run Jest and lint after every small batch.
4. Compare screenshots only for intentional, explicitly approved UI changes.
5. Review final diffs for unintended asset, style, layout, and navigation changes.
6. Stop and roll back the batch if route behavior or visual output differs unexpectedly.

Initial critical flows should include login, feed, add post, comments/reactions, profile,
friends, groups, messages/chat, notifications, and swap/checkout.

## Improvement sequence

1. Generate route and screen dependency inventory.
2. Establish test, lint, build, and visual baselines.
3. Separate authentication and API infrastructure.
4. Separate social/feed and post features.
5. Separate messaging and realtime features.
6. Separate groups/friends/profile.
7. Separate commerce/swap flows.
8. Consolidate duplicate services and Redux state.
9. Add TypeScript selectively to shared contracts and high-risk boundaries.
10. Run final Android/iOS build and regression validation.

No cleanup is considered complete until behavior, routes, assets, screenshots, and native
builds are verified.
