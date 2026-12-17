# Current handoff

**Stage — milestone 1 in progress. Home and Library are implemented.**

Agreed direction: public, free educational platform. Studio default, optional Paper theme, complete subject lists before lesson sections, unrestricted navigation and optional guidance. Preserve explanations and examples. Add content one session at a time. Keep HTML, CSS and TypeScript short. Defer AI and offline support.

## Available now

- Product, responsive design, source inventory, content guidelines, architecture and phased delivery notes.
- Responsive Home, Library, subject lists, local topic search and Studio/Paper switching. Browser storage remembers the theme and last opened topic only.
- The catalogue discovers MDX files in src/content/<subject>/<topic>.mdx. The Event Loop has a short preview only. No full migration, lesson completion, section resume, notes, practice, deployment or server.
- Build and five route tests passed. Local Chromium checks covered navigation, search, theme and recent topic persistence, and horizontal overflow at 360, 390, 768, 1024, 1440 and 1600px. See [run instructions](../README.md).

## Next session

When requested, continue [milestone 1](plan.md) with the [responsive reader](design.md) and the [Event Loop section map](curriculum.md). Add stable section IDs, shared Learn/Revise/Interview content and manual progress controls. Verify the source and rights before adapting it. Do not mark the guide migrated until all sections have been compared.
