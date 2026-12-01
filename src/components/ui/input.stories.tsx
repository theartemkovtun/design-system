import type { Meta, StoryObj } from "@storybook/react-vite"

import { Input } from "./input"

const meta: Meta = { title: "Components/Input" }
export default meta

export const Default: StoryObj = {
  render: () => (
    <div className="grid w-72 gap-2">
      <Input aria-label="Name" placeholder="Name" />
      <Input aria-label="Invalid" aria-invalid defaultValue="Invalid value" />
      <Input aria-label="Disabled" disabled placeholder="Disabled" />
    </div>
  ),
}
