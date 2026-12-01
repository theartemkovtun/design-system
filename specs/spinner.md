# Spinner

## 1. Purpose

`Spinner` is a small, continuously rotating icon that tells the user something is loading or in progress when the duration is unknown, for example while a request is in flight, inside a `Button` during submission, or in place of content that has not arrived yet.

No existing component covers this. `Badge` is a static status marker and `Button` has no loading state. Use `Spinner` when the wait is indeterminate. It is not a progress bar (see Out of scope).

## 2. API

Exports from `src/components/ui/spinner.tsx`, re-exported from `src/index.ts` and kept alphabetical:

- `Spinner`: the component.
- `spinnerVariants`: the `cva` variants function, exported the same way `badgeVariants` and `buttonVariants` are.
- `SpinnerProps`: the typed props interface.

```ts
interface SpinnerProps
  extends Omit<React.ComponentProps<"svg">, "children">,
    VariantProps<typeof spinnerVariants> {
  size?: "sm" | "md" | "lg"
  label?: string
}
```

| Prop        | Type                       | Default     | Description |
|-------------|----------------------------|-------------|-------------|
| `size`      | `"sm" \| "md" \| "lg"`     | `"md"`      | Visual size. `sm` = `size-3` (12px), `md` = `size-4` (16px), `lg` = `size-6` (24px). |
| `label`     | `string`                   | `"Loading"` | Accessible name, rendered as `aria-label`. |
| `className` | `string`                   | none        | Merged with `cn()` after the variant classes, so callers can override size or colour. |
| `...props`  | `React.ComponentProps<"svg">` | none     | Forwarded to the root `<svg>`. An explicit `aria-label` in props overrides `label`. |

The component holds no state, so there is no controlled or uncontrolled API.

Usage:

```tsx
import { Spinner, Button } from "@theartemkovtun/neith-ds"

<Spinner />
<Spinner size="lg" label="Loading results" />
<Button disabled><Spinner size="sm" label="Saving" /> Saving…</Button>
```

## 3. Composition

- **`Loader2Icon` from `lucide-react`**, which is already in `dependencies`. Render it as the root element. This matches the upstream shadcn/ui `spinner` component. The implementer may pull that with `pnpm dlx shadcn@latest add spinner --yes` and then adapt it. Fix the `cn` import to `@/lib/utils` if the CLI changes it, and add the `size` variant and `label` prop.
- **`cva`** (`class-variance-authority`) for the `size` variant. **`cn()`** from `@/lib/utils` for class merging.
- **`animate-spin`** from Tailwind for the rotation. `tw-animate-css` is already imported in `src/styles.css`, but plain `animate-spin` is enough.
- Colour comes from `currentColor` (lucide's default stroke), so the spinner takes its colour from the surrounding text and design tokens. Do not hard-code colours and do not change `src/styles.css`.
- No new dependencies and no edits to existing components.

Root element attributes:
- `data-slot="spinner"`
- `data-size={size}`
- `role="status"`
- `aria-label={label}`, unless an `aria-label` was passed in props
- base classes `animate-spin shrink-0` plus the size class

## 4. Behaviour

- The spinner always animates while it is mounted. It has no paused, disabled or error state. Callers show or hide it by mounting or unmounting it, for example `{isLoading && <Spinner />}`.
- **Sizes:** `sm`, `md` and `lg` map to the classes in the props table. With no `size` prop, it uses `md`.
- **Label:** the default accessible name is "Loading". `label` replaces it. An `aria-label` passed directly takes precedence over `label`.
- **Reduced motion:** add `motion-reduce:animate-[spin_1.5s_linear_infinite]` so the rotation slows down for users who prefer reduced motion. The spinner keeps rotating because the motion is what signals loading.
- **Inside other components:** it renders inline (an SVG) and inherits `currentColor`, so it works inside `Button`. `Button` already sizes direct `svg` children, and the spinner's own size class still applies through `cn` order where they conflict.
- `className`, `style`, `id`, `data-*` and other SVG props are forwarded to the root `<svg>`.

## 5. Accessibility

- **Role:** `status` on the root, which carries an implicit `aria-live="polite"`. Assistive technology announces the spinner when it is mounted.
- **Accessible name:** it is always present. The default is "Loading". It can be overridden with `label` or `aria-label`.
- **Keyboard:** the spinner is not interactive. It is not focusable, has no `tabIndex`, and does not appear in the tab order. There is no keyboard map.
- **Focus management:** none. Mounting or unmounting the spinner must not move focus.
- **Contrast:** it uses `currentColor`, so its contrast is the same as the surrounding text.

## 6. Acceptance criteria

1. `Spinner` and `spinnerVariants` are exported from `src/index.ts` (importable from the package entry).
2. `render(<Spinner />)` gives exactly one element with role `status` and accessible name "Loading" (`getByRole("status", { name: "Loading" })`).
3. `render(<Spinner label="Loading results" />)` gives an element with role `status` and accessible name "Loading results". No element is named "Loading".
4. `render(<Spinner label="A" aria-label="B" />)` gives an element with role `status` and accessible name "B".
5. With no `size` prop, the status element has `data-size="md"`.
6. With `size="sm"`, `size="md"` and `size="lg"`, the status element has `data-size` equal to `sm`, `md` and `lg` respectively.
7. The status element has `data-slot="spinner"` and is an `svg` element.
8. The status element is not focusable. After rendering `<><button>Before</button><Spinner /><button>After</button></>`, pressing Tab from "Before" moves focus straight to "After", and the status element has no `tabindex` attribute.
9. Rendering `<Button disabled><Spinner size="sm" label="Saving" /> Saving…</Button>` exposes a disabled button and a status element named "Saving" inside it.
10. A `className` passed to `Spinner` is present on the status element, and arbitrary props such as `data-testid="s"` and `id="x"` are forwarded to it.
11. The status element has the `animate-spin` class. This is the only class-level check, and it confirms the animation is applied.
12. The component renders without accessibility violations in the story and in tests (if the repo's axe setup is present, it reports no violations for each size).
13. Storybook has `Components/Spinner` with a `Default` story and stories showing all three sizes side by side, a custom label, and the spinner inside a disabled `Button`.
14. `docs/components/spinner.mdx` exists with frontmatter `name: spinner`, `title: Spinner`, a `summary`, `exports: [Spinner, spinnerVariants]`, keywords including `spinner`, `loading`, `loader` and `progress`, and `since: 0.2.0`. `registry.json` is regenerated and includes the `spinner` entry.
15. A single changeset `.changeset/add-spinner.md` declares a `minor` bump for `@theartemkovtun/neith-ds` and `pnpm check` passes.

## 7. Out of scope

- Determinate progress (percentage, progress bar or ring). This would be a separate `Progress` component.
- A `loading` prop on `Button`, or changes to any existing component.
- Colour or style variants beyond inheriting `currentColor`. Callers can recolour it with `className` (for example `text-muted-foreground`).
- Built-in overlay, full-page loader, delay-before-show or minimum-display-time logic.
- A visible text label next to the spinner. Callers can compose this themselves.
- A decorative mode (`aria-hidden`) that drops the status role.
- New dependencies or changes to the design tokens.
