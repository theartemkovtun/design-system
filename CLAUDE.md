# neith-ds

A design system for internal tools: shadcn/ui components packaged as one npm library,
`@theartemkovtun/neith-ds`. This repository is maintained by agents. Requests arrive from
Slack, an agent writes a spec, another implements it in a pull request, a third verifies it.

## Commands

- `pnpm install`: install dependencies.
- `pnpm check`: lint, typecheck, test, registry check, build. This must pass before you push.
- `pnpm test`: Vitest only. `pnpm vitest run src/components/ui/<name>.test.tsx` for one file.
- `pnpm registry`: regenerate `registry.json` after adding or editing docs frontmatter.
- `pnpm storybook`: Storybook on port 6006. `pnpm build-storybook` for a static build.

## Layout

- `src/components/ui/<name>.tsx`: component source, one file per component, kebab-case name.
- `src/components/ui/<name>.test.tsx`: behaviour tests (Vitest, Testing Library, user-event).
- `src/components/ui/<name>.stories.tsx`: Storybook stories, title `Components/<Title>`.
- `docs/components/<name>.mdx`: documentation with frontmatter (`name`, `title`, `summary`,
  `exports`, `keywords`, `since`). `registry.json` is generated from this frontmatter.
- `src/index.ts`: the public API. Every component file is re-exported here.
- `src/styles.css`: design tokens and the Tailwind entry. Shipped as `dist/styles.css`.
- `specs/<name>.md`: the spec a component was built from.

## Rules

- Build on what exists. Compose from components already in `src/components/ui` and from
  shadcn/ui primitives before writing anything from scratch. To pull a shadcn primitive in:
  `pnpm dlx shadcn@latest add <name> --yes`. After running it, check the new file: the CLI
  sometimes writes `import { cn } from "cn"` and adds a `cn` dependency. Fix the import to
  `@/lib/utils` and remove that dependency. A pulled-in primitive is a component like any
  other: it needs a test, a story, docs and an export.
- Follow the shadcn conventions used in the existing files: function components,
  `data-slot` attributes, `cn()` for class merging, `cva` for variants, props forwarded to
  the underlying element, colours only through the tokens in `src/styles.css`.
- Accessibility is part of done: correct roles and names, full keyboard operation, visible
  focus, `aria-invalid` and `disabled` states handled. Test these through roles, not classes.
- A component is done when it has source, tests, a story, docs, an export in
  `src/index.ts`, a regenerated `registry.json`, a changeset, and `pnpm check` passes.
- Every pull request carries exactly one changeset file, `.changeset/<short-slug>.md`:

  ```md
  ---
  "@theartemkovtun/neith-ds": minor
  ---

  Add MultiSelect, a searchable multi-select dropdown.
  ```

  Use `minor` for a new component or a new prop, `patch` for a fix, `major` for anything
  that removes or renames an export or prop or changes default behaviour.
- Do not run `changeset version` and do not edit `version` in `package.json` or
  `CHANGELOG.md`. The platform bumps the version just before merge.

## Changes that need a human

These pause the pipeline for human approval, so make them only when the request needs
them and say so in the pull request description:

- a `major` changeset, or any removed or renamed export or prop;
- edits to the tokens in `src/styles.css`;
- edits to an existing component's source beyond what the request asks for;
- new entries in `dependencies` or `peerDependencies`;
- anything under `.github/`, `scripts/`, `.changeset/config.json`, or the tool configs.

Never commit secrets and never add install scripts to `package.json`.
