<img src="assets/icon.svg" width="64" height="64" alt="">

# Engineering Mastery

[Open the library](https://engineering-mastery-three.vercel.app/library) · [Explore the architecture](docs/architecture.md) · [Run locally](#run-locally)

Engineering Mastery is an interactive study app for software engineers. Predict what a program will do, step through the execution and test the same idea in an interview question. No sign-in is required.

## Three ways to try it

- [The JavaScript event loop](https://engineering-mastery-three.vercel.app/library/javascript/event-loop) — predict the log order, then step through the queue and call stack.
- [How React renders](https://engineering-mastery-three.vercel.app/library/react/how-react-renders) — compare list keys and see how they affect component state.
- [Frontend system design](https://engineering-mastery-three.vercel.app/library/frontend-system-design/design-round) — work through a shared map editor and decide how to handle conflicting edits and failed saves.

## How it works

React and TypeScript power a static Vite app. The [catalogue](src/catalogue.ts) turns lesson files into navigable subjects. The [reader](src/Reader.tsx) reuses the same material for learning, revision and interview practice. [Interactive activities](src/activities) sit alongside the lessons. [Progress and notes](src/progress.ts) stay in the current browser.

## Run locally

Use Node.js 24 and npm. No account, environment variables or backend are required.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm test` for catalogue, route and activity tests, `npm run typecheck` for TypeScript and `npm run build` for a type-checked production build in `dist/`. Run `npm run preview` to serve the build locally.

## Start here

| Document | What it answers |
| --- | --- |
| [Product](docs/product.md) | What can a learner do? How do suggestions and progress work? |
| [Design](docs/design.md) | How should screens look and behave on different devices? |
| [Subject roadmap](src/roadmap.ts) | Which topics are planned in each subject? The Library tracks which are published. |
| [Curriculum](docs/curriculum.md) | What material exists and how do we publish a topic? |
| [Architecture](docs/architecture.md) | How will the app render, store data and deploy? |
| [Delivery plan](docs/plan.md) | What comes first and how will we test it? |
| [Current handoff](docs/status.md) | What is agreed, what is built and what comes next? |

Contributors and coding assistants should start with [AGENTS.md](AGENTS.md).
