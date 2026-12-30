# Curriculum and editorial guide

## Subject and topic tracker

[The roadmap](../src/roadmap.ts) defines the ordered subject and topic names used in the Library. Plan titles there first. A matching MDX topic under the subject ID supplies its one-based order, exact title and content. The catalogue derives publication counts automatically. Keep unpublished topic names in the roadmap only. A subject page lists them in order as plain text marked Planned, with no lesson route. Keep published paths stable. Run the catalogue tests when changing titles or order.

The six main guide series, networking, backend and the first deployment chapter follow the inventory below. HTML/CSS, TypeScript and optional DSA practice are short tracks. Deferred areas remain outside these counts. Topic order guides browsing without gating access.

## Source inventory

This structural audit counts source material, not published lessons. It does not establish technical accuracy or redistribution rights. Keep raw collections outside the public repository.

| Source area | Guides | Level-two sections |
| --- | ---: | ---: |
| JavaScript | 10 | 122 |
| React | 12 | 164 |
| Data structures | 7 | 92 |
| Frontend system design | 15 | 293 |
| Decision-making | 7 | 121 |
| UX | 7 | 115 |
| Total | 58 | 907 |

All 58 guides include checks with expandable answers. 57 have an explanation recap. Common mistakes sometimes use different headings. Map by meaning. Ten resource lists and additional references for CSS, TypeScript, testing, tooling, Node.js and leadership can inform research.

| Handbook | Chapters | Tables | Hyperlinks |
| --- | ---: | ---: | ---: |
| Backend | 17 | 52 | 63 |
| Networking | 14 | 50 | 31 |
| Deployment | 1 | 11 | 4 |

The backend and networking chapters include troubleshooting, questions, answers and further reading. Three existing interactive lessons and three diagrams cover the first backend chapter and first two networking chapters. Inspect them individually before adapting. Check converted tables, lists, code, text diagrams and links against each source.

## Teaching style

Use [the opening of How the Internet Works](../src/content/networking/how-the-internet-works/journey.mdx) as the reference for tone, pacing and depth. Make the first read easy and keep the engineering detail. Use the clearest parts of each guide as the baseline for readability. Preserve useful examples, analogies and troubleshooting steps when organizing material into shorter sections.

- Begin with something the reader can picture, such as opening a task or clicking Save. Ask what happens next. Explain why the next step exists before introducing its technical name. Expanding an acronym alone does not explain it.
- Assume no backend or networking experience. Start from the browser, follow one example across boundaries and introduce one new idea at a time. Show the basic path first. Put protocol variants and implementation details after it.
- Use a small diagram or optional interaction when it clarifies the mechanism. Explain the same result in ordinary text. Use analogies to get started, then show where the real system differs.
- For JavaScript and React, predict a result and explain surprising behavior. For data structures, show the everyday operation before complexity. For design and decisions, compare choices against a concrete constraint and explain what would change the answer.
- End with realistic failure cases, a spoken recap and questions that require reasoning. Keep technical vocabulary in the recap once the lesson has taught it.
- Write for a reader who is still learning English. Use short, direct sentences and familiar words. Avoid idioms, figurative phrases and vague references such as “the way a ticket would” or “fails loudly”. Say what happens in concrete terms. Keep essential technical vocabulary and explain each term in simple language when it first appears.
- A lesson may be read without the lessons before it. When a term from an earlier lesson appears, such as Docker, container, image, pipeline or load balancer, give a one-sentence reminder at its first use in the lesson. A link to the earlier lesson alone is insufficient.
- Write clock times in digits, such as 2:10 AM or 9:00 AM. Do not spell them out as “ten past two in the morning” or “noon”.
- Review each opening as a newcomer. If understanding the first paragraph requires looking up several terms or jumping ahead, rewrite it. Keep later examples, trade-offs and exceptions accurate and specific.

## Editorial priorities

- Keep frontend system design a high-priority subject with foundations and case studies. Work from requirements and constraints through architecture, trade-offs, failure modes and how to defend decisions. Keep it independently accessible.

- Teach JavaScript, React, browser behaviour, architecture and decision-making in depth. Include UI design, accessibility and practical critique throughout.
- Keep HTML, CSS and TypeScript concise. Cover essentials, common failures and realistic decisions. Link deeper references as needed.
- Start backend and networking from the beginning. Define terms before relying on them. Follow a request from familiar browser behaviour into unfamiliar systems.
- Keep data structures practical. DSA drills and machine coding are optional. Python Fundamentals has all ten chapters published, written one chapter at a time, and ends with a two-part capstone: diagnose an inherited module, then build and test a small multi-file program against a rubric. It teaches Python from the beginning for engineers who already know JavaScript or TypeScript: show a small backend-flavoured task, then predict, run, change and explain. Each chapter includes reading unfamiliar code, a labelled simulation, debugging from real tracebacks and independent challenges with expected output and self-checks before a hidden solution. Hints decrease across challenges. Run every program and output on a real interpreter before publishing. Infrastructure, Cloud and DevOps continues the task service from Linux Essentials: record command output from a real run, then adapt names and paths to the example. Its remaining topics are planned titles. Distributed systems and advanced Python and TypeScript are planned as titles only. Product Engineering, Leadership and Customer Problem-Solving aims at senior and staff-level judgment: each lesson follows one concrete case, asks the reader to choose before it shows an answer and ends with a spoken interview answer. Label invented customers and numbers as invented. Defer AI and business tracks.
- Publish one topic per session as needed. Any published subject may be explored independently.

## JavaScript topic order

1. Values, Types and References
2. Scope and Closures
3. Functions and this
4. Prototypes and Classes
5. The Event Loop
6. Promises and async/await
7. Async Patterns
8. Memory
9. Useful Patterns
10. Modules, Iteration and Language Features

## Interactive pilot — The Event Loop

Use this as a representative lesson because it exercises prose, code, interactive state, tables and recall. Teach it fifth. Introduce callback and promise basics before asking readers to predict microtask order.

| Section | What the reader should get |
| --- | --- |
| 01 The idea | Why a busy main thread delays interaction |
| 02 The parts | Distinguish the stack, browser APIs, tasks and microtasks |
| 03 The loop step by step | Explain a task, a microtask checkpoint and a rendering opportunity |
| 04 Worked example | Trace a promise chain, an await continuation and a timer |
| 05 Zero-delay timers | Explain eligibility versus actual execution |
| 06 Microtask starvation | Recognise why more microtasks can keep a page blocked |
| 07 Rendering | Explain where requestAnimationFrame fits |
| 08 Long tasks | Compare yielding, reducing work and workers |
| 09 React | Relate scheduling to an interface without equating React and the browser |
| 10 Node.js | Explain the scope of the browser model and relevant differences |
| 11 Common mistakes | Diagnose incorrect assumptions |
| 12 One-minute explanation | Reuse in Revise |
| 13 Check yourself | Predict, explain and reveal answers in Interview |

The worked example logs 1, schedules a timer for 2, chains resolved promise handlers for 3 and 4, immediately runs an async function logging 5 before awaiting null and 6 after, then logs 7. Verify output 1 5 7 3 6 4 2. Explain why 6 is queued before 4. Distinguish a pending timer from a queued task. Provide step forward, back, replay and a readable trace table.

## Checklist for every new topic

1. Inventory every section and map it to a destination. Record intentional merges and any unresolved gaps. Preserve the original outside the app.
2. Write plain-language explanations of the problem, prerequisites and internal mechanism before the interaction. Include a worked example, a real use case, trade-offs, failures and a concise recap where relevant.
3. Choose interaction by subject. Walk through code for JavaScript, trace a request for backend, compare layouts for design or vary constraints for architecture. Include a text alternative.
4. Verify claims against primary references such as MDN, the HTML and ECMAScript specifications, React documentation, W3C WAI, FastAPI and PostgreSQL. Test examples. Record specific URLs and the actual review date.
5. Use original or appropriately licensed text and assets. Remove private details. Check attribution, links, mobile layout, both themes, keyboard interaction and completeness before marking published.
