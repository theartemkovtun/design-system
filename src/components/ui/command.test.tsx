import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "./command"

function Fruits({ onSelect }: { onSelect?: (value: string) => void }) {
  return (
    <Command>
      <CommandInput placeholder="Search" />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandItem onSelect={onSelect}>Apple</CommandItem>
        <CommandItem onSelect={onSelect}>Banana</CommandItem>
      </CommandList>
    </Command>
  )
}

describe("Command", () => {
  it("filters items by the search text", async () => {
    render(<Fruits />)
    await userEvent.type(screen.getByPlaceholderText("Search"), "ban")
    expect(screen.getByText("Banana")).toBeInTheDocument()
    expect(screen.queryByText("Apple")).not.toBeInTheDocument()
  })

  it("shows the empty state when nothing matches", async () => {
    render(<Fruits />)
    await userEvent.type(screen.getByPlaceholderText("Search"), "zzz")
    expect(screen.getByText("No results.")).toBeInTheDocument()
  })

  it("selects the highlighted item with Enter", async () => {
    const onSelect = vi.fn()
    render(<Fruits onSelect={onSelect} />)
    await userEvent.type(screen.getByPlaceholderText("Search"), "app{Enter}")
    expect(onSelect).toHaveBeenCalledWith("Apple")
  })
})
