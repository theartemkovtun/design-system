# neith-ds

A design system for internal tools, built on [shadcn/ui](https://ui.shadcn.com) and
maintained by agents.

```sh
npm install @theartemkovtun/neith-ds
```

```tsx
import "@theartemkovtun/neith-ds/styles.css"
import { Button } from "@theartemkovtun/neith-ds"

export function Save() {
  return <Button>Save</Button>
}
```

`styles.css` is a compiled stylesheet that includes the design tokens and Tailwind's base
reset. Add the `dark` class to a parent element for the dark theme.

Component documentation lives in `docs/components`. `registry.json` lists every component.

## Development

```sh
pnpm install
pnpm check       # lint, typecheck, test, registry check, build
pnpm storybook
```

See `CLAUDE.md` for the conventions contributors, human or agent, follow.
