# Technical decisions

## First release

Build a static, public, client-side learning application with a zero recurring cost target. Use React, TypeScript, Vite, React Router, Tailwind CSS with theme variables, MDX and Markdown, and Shiki for code highlighting. Use React and SVG for interactions. Add icons or specialised diagram libraries only where useful. Test logic and components with Vitest and React Testing Library.

The application should build from a clean checkout without private source folders, credentials, external services or a database. No custom server, account system, paid APIs, service worker or offline guarantee.

## Content flow

Reviewed lesson files → validated catalogue → subject lists, section routes, search and reader.

Suggested structure for implementation, not existing files:

    content/javascript/event-loop.mdx
    src/content/       catalogue and validation
    src/reader/        reading modes and navigation
    src/activities/    shared interactive components
    src/progress/      storage adapter and recommendations

Use a stable topic ID, subject ID, title, order, summary, publication state, section IDs and titles, review date and sources. Use explicit IDs rather than array positions or headings for saved locations. Tag recap and question sections for reuse. Reserve new React components for custom behaviour. Ordinary lessons should need only content edits.

Discover lessons at build time. Reject duplicate identifiers, broken internal references and missing required metadata. Index published content only. MDX can execute code, so compile trusted, reviewed files only. A public repository exposes all committed drafts, even when the app hides them.

Proposed paths include /, /library, /library/javascript, /library/javascript/event-loop/worked-example, /practice, /progress and /saved. Preserve deep links on refresh, browser history and shared URLs. Configure Vercel fallback routing for client-rendered paths if required. Keep notes and personal state out of URLs.

## Browser storage

Use a versioned localStorage adapter. Keep these records distinct:

| Record | Key and contents |
| --- | --- |
| Preferences | Theme, text scale, suggestions and time preference |
| Resume | Last global and per-subject topic, section and reading anchor |
| Activity | Topic ID, last visit and optional explicit completion time |
| Understanding | Section ID, rating and review flag |
| Saved | Section ID, bookmark and plain-text note |
| Practice | Exercise ID and answer history independent of reading |

Scope section identifiers by topic. Restore valid positions only. Handle missing or renamed content gracefully. Preserve other records on parse or write errors. Render notes as text. Storage is specific to the browser profile and origin, accessible on shared devices and vulnerable to clearing. Never promise backup or automatic sync. Consider export and import before adding remote storage.

## Hosting and later options

Use a public GitHub repository and Vercel Hobby for eligible personal, non-commercial use. Use the provided domain. Check [Hobby limits](https://vercel.com/docs/plans/hobby) before deployment or any commercial change. Keep the static bundle public-safe and review dependencies for licensing. Publishing requires a separate request.

Consider Supabase Free only if cross-device sync becomes necessary. At that point define authentication, per-user access policies, conflict resolution and deletion before connecting any personal data. Never expose a service key. Pricing and free-tier eligibility must be rechecked. No provider setup is needed now.
