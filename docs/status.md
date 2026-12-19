# Current handoff

**Stage — All 12 subjects available with 97 topics and 1,130 sections.** See [run instructions](../README.md). [Production site](https://engineering-mastery-three.vercel.app/) verified. Progress is stored locally.

## Curriculum tracker

The Library derives publication status from the [ordered roadmap](../src/roadmap.ts) and published MDX files. All 97 topics in the current 12-subject roadmap are published. Backend Engineering includes all 17 topics. DSA Practice remains a separate optional subject with three topics. Publication tracks content availability independently of learner progress. A full technical and accessibility audit remains open.

## Working now

- Engineering Blogs at `/blogs` has 12 engineering case studies in four categories with search, category selection and reading prompts. Original links checked 2026-12-19. Local checks passed for the production build, 75 tests and Chromium filtering and reset at 320, 390, 768 and 1440px. The existing bundle size warning remains. External articles have no progress tracking.

- The Library search focus ring surrounds the rounded field and icon. The production build and 74 tests passed. Chromium checked Tab, blur, icon clicks and stable field dimensions in both themes at 320, 768 and 1440px.

- Vercel uses the Vite preset at the repository root. The rewrite in vercel.json lets direct lesson and progress links load the React router. All 74 tests and the production build passed. Local preview returned the app shell for Home, Progress and a nested lesson. Verify a hard refresh on the production domain after import.

- Observability and Reliability (12 sections) follows a delayed save from browser to gateway, connection pool and database, combining signals, incident response and recovery. DSA Practice covers Complexity and Problem Solving (11), Array and String Patterns (11) and Tree and Graph Practice (12). Each has a worked trace, optional scenario, recap and reasoning questions. Sources checked on 2026-12-18.
- Production build and 74 app tests passed. Chromium checked the 46 new sections at 320, 360, 768 and 1440px across both themes, activating all 12 scenario choices with Enter. Separate checks ran the published JavaScript examples against 3,280 small arrays and 512 directed graphs, including duplicate IDs, Unicode code points, unreachable destinations and cycles. The minified entry bundle remains above Vite’s warning threshold at 533.42 kB (141.23 kB gzip).

- Ten topics add 95 sections. Networking adds WebSockets and Server-Sent Events (9), Container and Cloud Networking (9), Network Security and VPNs (9) and Performance and Troubleshooting (10). Backend adds Caching and Redis (9), Background Jobs, Queues and Events (9), Real-Time Backends (9), Architecture and Integration (10), Backend Security (10) and Testing Backend Systems (11). References checked on 2026-12-18.
- Protocol and server delivery lessons share reconnect examples. Container, VPN and infrastructure configuration are explained through local scenarios. Redis, queue, webhook and upload examples describe contracts and recovery without live infrastructure. Testing uses an in-memory FastAPI example, with database and external-service checks discussed separately.
- Production build and 74 app tests passed. All six extracted pytest cases passed in isolation. Chromium checked all 95 sections at 320, 360, 768 and 1440px across Paper and Studio and activated 30 choices with Enter. Physical-device and screen-reader checks remain open. Vite still flags the main bundle at 523.54 kB minified (139.35 kB gzip).

- Ten topics add 99 sections. Networking covers TLS and HTTPS (9), Proxies and Load Balancers (10) and CDNs and the Edge (10). Backend adds Choosing a Datastore (9), Authentication and Authorization (10) and Processes, Threads and Async Work (10). Disagreement and Changing Course (10), Practice and Decision Journals (10), Interface Writing (10) and Making UX Decisions at Work (11) follow a shared archive and recovery scenario. Sources checked on 2026-12-18.
- Networking combines protocol explanations with browser observations and release failures. Backend groups store selection by workload and demonstrates permissions and asynchronous waits in Python. Examples omit live proxy configuration, a full identity provider and database connections. Decision drills and UI reviews use fictional data.
- Production build and 74 tests passed. Chromium checked 99 new sections at 320, 360, 768 and 1440px across both themes and exercised all 30 choices with Enter. Python examples ran locally. Physical-device and screen-reader checks remain open. Vite reports the main bundle just over 500 kB minified (about 135 kB gzip). Review initial catalogue loading as content grows.

- Ten topics add 107 sections. SQL and Data Modeling (11), Indexes and Query Performance (10) and Transactions and Concurrency Control (10) share a task schema. DNS (10), TCP, UDP and Sockets (11) and HTTP Versions (11) follow a browser request. Thinking Traps and AI Assistance (11) and Explaining a Decision (10) share a search investigation. Feedback, States and Motion (11) and Navigation and Discovery (12) cover a board journey. References checked on 2026-12-18.
- The database guides combine modeling, safe application access and migrations around one dataset. Examples ran in isolated PGlite, including the zero-row stale write. The save race simulates both write orders with version checks on and off. Real concurrent database sessions and performance benchmarks were outside this exercise. Network troubleshooting is grouped with each protocol. Decision practice and interface reviews use local scenarios.
- Production build and 74 tests passed. Chromium opened all 107 new sections across both themes at 320, 360, 768 and 1440px and exercised keyboard controls without overflow or page errors. Physical-device and screen-reader checks remain open. Reserve index.mdx for topic metadata and use a distinct section ID for each lesson page.

- Ten topics add 110 sections. Chat (11), Live Dashboard (12), Collaborative Editor (12) and Design System (12) finish the planned frontend design cases. Deciding with Incomplete Information, Forms and Input, Switching and Routing, and NAT and Firewalls each add 10. Designing HTTP APIs adds 11 and Building Services with FastAPI adds 12. References checked on 2026-12-18.
- Cases combine scope and estimates with architecture, failure paths and timed interview practice. Autosave connects the decision and form guides. Networking combines packet traces with diagnosis and a local longest-prefix exercise. The API contract and FastAPI example distinguish production requirements from a deliberately small in-memory service. The learning app has no new backend.
- Production build and 72 tests passed. Chromium checked all 110 sections at 320, 360, 768 and 1440px across both themes, including keyboard exercise controls, without page overflow or runtime errors. The button snippet type-checked. The extracted FastAPI example passed pytest in isolation, with additional checks for invalid inputs, missing tasks and response filtering. Physical-device and assistive technology checks remain open.

- Ten topics add 103 sections. React covers Server Data (9), Forms and Actions (10), Component Patterns (9) and Server Rendering (10). News Feed and Autocomplete each have 12 sections. Comparing Options and Layout and Visual Hierarchy each have 9. Addresses, Subnets and Ports has 12 and Python for Backend Work has 11. References checked on 2026-12-18.
- Production build and 68 tests passed. Chromium opened all 103 sections at 320, 360, 768 and 1440px across Paper and Studio. Exercises responded to Enter without page overflow or runtime errors. React excerpts type-checked with example application dependencies supplied. Python examples and the delayed autocomplete response were exercised separately. Physical-device, input method and screen-reader testing remain open.
- Guide coverage is grouped by the example being taught. React combines internal mechanics with implementation and failure paths. Each case study combines capacity with loading, data with request contracts, and rollout with interview practice. Decision scoring and sensitivity use the same feed. The two layout examples share a review card. Network diagnostics follow one pair of devices. Python uses an in-memory request walkthrough. Full framework integrations, live networking and production storage are outside these exercises.

- Types, Unions and Narrowing (8 sections) and Generics and API Boundaries (9) cover save states and validating API replies. Case Study · Task Board (18) includes a 45-minute design round, pending moves, concurrent edits and recovery. Each topic has a local scenario. References checked on 2026-12-18.
- All 67 tests and the production build passed. The TypeScript examples passed strict type checking. Chromium opened all 35 new sections at 360, 768 and 1440px and exercised the scenarios without page overflow or runtime errors. The collaborative board is a design exercise. There is no live service.

- Semantic HTML and Forms (8 sections) previews real browser form data. Responsive Layout and the Cascade (9) includes a resizable grid. Linux Essentials (10) uses a simulated port conflict. No commands run on a server. References checked on 2026-12-18.
- Production build and 67 tests passed. Chromium opened all 27 new sections at 360, 768 and 1440px without page overflow or runtime errors. The grid changed from one to two columns at 292px and to three at 444px. Physical-device and screen-reader checks remain open.

- Performance (14 sections), Reliability, UI States and Monitoring (19), Ordering and Search (14), Concurrent Rendering (13) and Testing and Delivery (16) follow their corresponding guides. Checked the linked references on 2026-12-18. Two exercises compare task object identities and step through binary search. Three scenarios cover save recovery, scheduling and test selection.
- Production build and 65 tests passed. Chromium opened all 76 new routes at 360, 768 and 1440px without page overflow or runtime errors. Exercises use local data and illustrative scenarios. No external service is required.

- The fifth and sixth topics of React, Frontend System Design and Practical Data Structures add 81 sections. Refs, Portals, Events and Errors (10), Accessibility (18), Queues and Stacks (12), Context (10), Security (18) and Caches and Lookups (13) each include an interactive example. Source links checked on 2026-12-18. Security scenarios illustrate defensive decisions without performing network operations.
- Production build and 58 tests passed. Chromium checked all 81 routes at 360, 768 and 1440px and exercised all six examples. The checks covered layout overflow and runtime errors. Physical-device and screen-reader evaluation remain open.

- React Internals (16 sections), Web Performance and the Browser (20) and Graphs and Dependencies (14) follow the fourth guides. On 2026-12-18, checked the linked references and tested the three teaching models. Production build and 52 tests passed. Chromium checked all 50 routes at 360, 768 and 1440px.

- Effects (15 sections), Trees (12) and Networking and APIs (16) follow the third guide in each subject. Checked the React, data structure, accessibility and web protocol references on 2026-12-18. The reply exercise uses React cleanup with manually delivered local replies. The folder example illustrates visible rows. The request timeline models independent requests with fixed service times and no bandwidth contention.
- Production build and 49 tests passed. Chromium opened all 43 new production routes at 360, 768 and 1440px with no page overflow or runtime errors, and exercised the three examples.

- On 2026-12-18 the 21 Networking and Backend sections were revised around a shared task lookup. Their section IDs and order are unchanged. The two step-through examples illustrate a request without sending traffic. Follow the [teaching style](curriculum.md#teaching-style) in future lessons.
- State (15 sections), Normalized Data (13) and Architecture (16) cover the second guide in each subject. Checked the linked React, Redux, rendering, caching and architecture references on 2026-12-18. Exercises cover queued state updates, shared records and choosing how to render each shop page.
- The build and 46 tests passed. Chromium opened all 65 new or revised routes from production assets at 360, 768 and 1440px. No page overflow or runtime errors were observed.

- Home, Library, subject lists, topic search and Progress. Studio and Paper themes. First visits start with values and references. Returning readers resume their last section.
- Ten JavaScript topics, 122 independently loadable sections. Values and identity lead to scope and closures, function calls and receivers, prototype lookup, the event loop and promises. Function values come before binding rules. Introduce callbacks, promises and await before tracing the loop. Every topic remains directly accessible.
- React begins with How React Renders. Its 14 sections follow a task board through rendering, reconciliation, state identity and composition. The key experiment uses real component state. Checked React documentation on 2026-12-17. All 14 routes passed Chromium checks at 360px in Paper and 1440px in Studio. The production build and 29 tests passed, including reordering and resetting the experiment.
- Frontend System Design starts with How to Run a Design Round. Its 17 sections use a shared map editor, an interactive polling estimate and seven recall questions. Checked the framework, web metrics, status messages, HTTP contracts, Fetch and collection references on 2026-12-17. The production build and 32 tests passed. Chromium covered all 17 routes at 360, 768 and 1440px and the load comparison. The numbers model hypothetical traffic, not a measured service.
- Five introductory topics add 61 sections. Choosing the Right Structure counts actual searches and Map operations. How the Internet Works and The Request Lifecycle follow the same task lookup. How People Use Screens and How Decisions Work include scenarios about feedback and reversibility. The four scenario exercises illustrate outcomes with text, without live services. Each lesson includes five recall prompts. Checked topic references on 2026-12-17. The build and all 41 tests passed. Chromium exercised the production assets for all 61 routes at 360, 768 and 1440px with no page overflow or runtime errors.
- Topic folders under each subject in src/content contain index.mdx with public metadata, ordered section IDs and references. Each ID maps to a sibling MDX file. Use stable identifiers. Include mistakes, recap and questions for the shared review modes.
- Collapsible outline, text sizing, three reading modes, reversible topic completion, notes, bookmarks and section ratings. Local storage saves the current section, not the exact pixel offset. No device sync.
- Interactive examples in object identity, closures, function receivers and prototype lookup use real JavaScript operations. Exercise controls reset locally and never mark a lesson complete.
- Event Loop section 4 includes a ten-step trace and text equivalent. The timer label tracks an outstanding callback rather than asserting exactly when it enters a queue.

- Topic six teaches await continuation before pitfalls. Recovering from errors, tracing await and comparing four promise methods are interactive. All 12 sections were checked at 360px and 1440px in Chromium.

- Async Patterns covers scheduling, cancellation, retries and ordering with two simulations. Checked all sections at 360px and 1440px in Chromium.

- Memory covers reachability, leak diagnosis and cache eviction with two interactive models. Checked all sections at 360px and 1440px in Chromium.

- Useful Patterns adds timing and memoization experiments.  Checked all sections at 360px and 1440px in Chromium.

- Topic ten covers modules, iteration, proxies and defaults. It includes a simulated live binding, a step-through generator and a fallback operator comparison. All ten sections were checked at 360px and 1440px in Chromium.

## Verification and limits

The subject list change passed the production build and 36 tests. The local Library showed all 12 subjects in the browser. The catalogue test renders every section, checks review modes and detects orphan pages. The 122 JavaScript section counts and IDs were checked against the ten outlines and source section counts. On 2026-12-17, checked the first five topic references and reviewed the event-loop timing explanations. Original study material was adapted and generalised. A full technical review of every earlier example remains open. Do not assume the structural audit verifies every statement.

Production build and route tests run via npm run build and npm test. Local Chromium smoke checks covered the first 62 section routes, the trace, notes, ratings and resume. Checked the worked example at 360, 390, 768, 1024, 1440 and 1600px. Sidebar hover and selection use colour and an inset indicator without changing label weight or wrapping. The four foundation experiments were also checked at 360px in Paper and 1440px in Studio. Full accessibility review and testing on physical devices remain open.

## Next session

The initial roadmap is complete. Verify the live domain, direct lesson links and mobile reading. Review the entry bundle size warning.

A future extension could cover backend system design through end-to-end case studies. Start with requirements and capacity, then connect the client, API contracts, data model, consistency, queues, caching, authorization, failure recovery, observability and rollout. Ask learners to defend trade-offs across the whole system. This direction is outside the current 97 topics. Wait for a separate request before expanding the roadmap.
