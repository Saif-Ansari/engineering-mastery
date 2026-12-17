<img src="assets/icon.svg" width="64" height="64" alt="">

# Engineering Mastery

A free learning platform for engineers who want to understand how software works, explore examples and practise technical decisions.

**Engineering reader.** Start with values and references or choose any published subject in the Library. Compare data structures, follow a request through the network and backend, critique interface feedback or practice making engineering decisions. How to Run a Design Round follows a shared map editor through concurrent edits and save recovery. How React Renders includes an interactive comparison of list keys. Learn, Revise and Interview share the same lesson material. The Event Loop and Promises lessons include execution traces and interactive experiments. Progress, saved sections and notes stay in the current browser.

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
