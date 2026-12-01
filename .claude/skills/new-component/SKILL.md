---
name: new-component
description: Steps for adding a new component to the design system, from spec to a green `pnpm check`. Use when implementing a component spec or adding a shadcn primitive.
---

# Adding a component

Work from the spec in `specs/<name>.md`. If something in the spec cannot be built as
written, build the closest correct thing and state the difference in the pull request.

1. **Look first.** Read `registry.json` and the two or three closest components in
   `src/components/ui`. Reuse them. Check whether shadcn/ui already has the piece you need.
2. **Pull primitives** you need with `pnpm dlx shadcn@latest add <name> --yes`, then fix
   the `cn` import if the CLI got it wrong (see `CLAUDE.md`). Each pulled primitive needs
   its own test, story, docs page and export.
3. **Write the source** at `src/components/ui/<name>.tsx`. Export a typed props interface.
   Support controlled and uncontrolled use where the component holds state (`value`,
   `defaultValue`, `onValueChange`). Forward `className` and remaining props.
4. **Write tests** at `src/components/ui/<name>.test.tsx`. Cover every acceptance criterion
   in the spec. Drive the component the way a user would: `userEvent`, queries by role and
   accessible name, keyboard paths as well as pointer paths.
5. **Write a story** at `src/components/ui/<name>.stories.tsx` with a `Default` export that
   shows the main states. Add more named stories for states a reviewer should see
   (open, disabled, error, many items). The verifier screenshots these.
6. **Write docs** at `docs/components/<name>.mdx` with full frontmatter, a usage example
   that imports from `@theartemkovtun/neith-ds`, a props table and accessibility notes.
7. **Export** from `src/index.ts`, keeping the list alphabetical.
8. **Regenerate** the registry: `pnpm registry`.
9. **Add the changeset** at `.changeset/<short-slug>.md`.
10. **Run `pnpm check`** and fix everything it reports. Do not push until it passes.
