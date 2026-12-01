import type { Meta, StoryObj } from "@storybook/react-vite"

import { Badge } from "./badge"

const meta: Meta = { title: "Components/Badge" }
export default meta

export const Default: StoryObj = {
  render: () => (
    <div className="flex gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
    </div>
  ),
}
