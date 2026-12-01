import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "./button"
import { Spinner } from "./spinner"

const meta: Meta<typeof Spinner> = {
  title: "Components/Spinner",
  component: Spinner,
}
export default meta

type Story = StoryObj<typeof Spinner>

export const Default: Story = {}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Spinner size="sm" label="Loading small" />
      <Spinner size="md" label="Loading medium" />
      <Spinner size="lg" label="Loading large" />
    </div>
  ),
}

export const CustomLabel: Story = {
  args: { size: "lg", label: "Loading results" },
}

export const InButton: Story = {
  render: () => (
    <Button disabled>
      <Spinner size="sm" label="Saving" /> Saving…
    </Button>
  ),
}

export const Muted: Story = {
  args: { className: "text-muted-foreground" },
}
