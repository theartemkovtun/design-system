import type { Meta, StoryObj } from "@storybook/react-vite"

import { Input } from "./input"
import { Label } from "./label"

const meta: Meta = { title: "Components/Label" }
export default meta

export const Default: StoryObj = {
  render: () => (
    <div className="grid w-72 gap-2">
      <Label htmlFor="story-email">Email</Label>
      <Input id="story-email" type="email" />
    </div>
  ),
}
