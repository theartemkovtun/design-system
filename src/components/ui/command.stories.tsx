import type { Meta, StoryObj } from "@storybook/react-vite"

import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./command"

const meta: Meta = { title: "Components/Command" }
export default meta

export const Default: StoryObj = {
  render: () => (
    <Command className="w-72 rounded-lg border">
      <CommandInput placeholder="Search..." />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandGroup heading="Fruits">
          <CommandItem>Apple</CommandItem>
          <CommandItem>Banana</CommandItem>
          <CommandItem>Cherry</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}
