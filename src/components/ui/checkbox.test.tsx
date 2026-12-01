import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

import { Checkbox } from "./checkbox"

describe("Checkbox", () => {
  it("toggles on click and reports the change", async () => {
    const onCheckedChange = vi.fn()
    render(<Checkbox aria-label="Accept" onCheckedChange={onCheckedChange} />)
    const box = screen.getByRole("checkbox", { name: "Accept" })
    await userEvent.click(box)
    expect(box).toBeChecked()
    expect(onCheckedChange).toHaveBeenCalledWith(true)
  })

  it("toggles with the space key", async () => {
    render(<Checkbox aria-label="Accept" />)
    const box = screen.getByRole("checkbox", { name: "Accept" })
    box.focus()
    await userEvent.keyboard(" ")
    expect(box).toBeChecked()
  })
})
