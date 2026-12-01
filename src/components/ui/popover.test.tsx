import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

import { Popover, PopoverContent, PopoverTrigger } from "./popover"

describe("Popover", () => {
  it("opens on trigger click and closes on Escape", async () => {
    render(
      <Popover>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>Panel</PopoverContent>
      </Popover>,
    )
    expect(screen.queryByText("Panel")).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole("button", { name: "Open" }))
    expect(screen.getByText("Panel")).toBeInTheDocument()
    await userEvent.keyboard("{Escape}")
    expect(screen.queryByText("Panel")).not.toBeInTheDocument()
  })
})
