import type { Meta, StoryObj } from "@storybook/react-vite"

import { Checkbox } from "./checkbox"
import { Label } from "./label"

const meta: Meta = { title: "Components/Checkbox" }
export default meta

export const Default: StoryObj = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="story-terms" defaultChecked />
      <Label htmlFor="story-terms">Accept terms</Label>
    </div>
  ),
}
