import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "./button"

const meta: Meta = { title: "Components/Button" }
export default meta

export const Default: StoryObj = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
      <Button disabled>Disabled</Button>
    </div>
  ),
}
