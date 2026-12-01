import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "./button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./dialog"

const meta: Meta = { title: "Components/Dialog" }
export default meta

export const Default: StoryObj = {
  render: () => (
    <Dialog defaultOpen>
      <DialogTrigger asChild>
        <Button>Delete</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete project?</DialogTitle>
          <DialogDescription>This cannot be undone.</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  ),
}
