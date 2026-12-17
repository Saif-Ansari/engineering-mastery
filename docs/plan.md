# Incremental delivery

Build only after approval. Use one complete vertical slice to validate the experience. Avoid bulk imports.

## 1. First usable session

- Scaffold the agreed stack, lock dependencies and document the actual runtime and commands.
- Establish Studio and Paper themes, responsive shell, Home, Library, JavaScript topic list and reader. Show only working links.
- Publish one reviewed lesson. The proposed [Event Loop pilot](curriculum.md) covers all 13 sections. Include written explanations, runnable interaction controls, a static trace and recall prompts.
- Implement Learn, Revise and Interview using shared material. Remember reading position per subject, manual completion and independent confidence ratings locally.

**Acceptance** — A first-time reader can find the topic, follow the explanation, inspect each example step, switch modes and resume the same section after reload. They can skip exercises and undo completion. The desktop layout has no oversized gap between outline and lesson. Tablet and phone layouts preserve the content.

## 2. Independent study

Add a second subject when needed, then suggestions, history, notes, bookmarks, local search and preferences. Enable Progress and Saved as their data becomes available.

**Acceptance** — Choosing an unsuggested lesson updates history and per-subject resume state. Pausing suggestions affects no progress. Notes remain local. Test blocked storage and empty search results.

## 3. Practice and growth

Add optional recall, UI critique, decision exercises and on-demand interview practice. Adapt further lessons session by session. Review new libraries against actual examples before introducing them.

**Acceptance** — Opening a new published topic requires no edits to navigation. No activity locks any lesson. A practice answer does not mark a topic read.

## Verification before release

- Run the established type checks, tests and production build. Verify the console, asset loading and direct-route refresh.
- Test catalogue ordering, duplicate IDs, navigation, progress persistence, storage errors, note isolation, mode switching and example output.
- Check the [design matrix](design.md) including keyboard-only use and readable alternatives to dynamic content.
- Review public files and generated assets for private material, credentials, copyright and attribution. Confirm hosting eligibility and get explicit publication approval.
