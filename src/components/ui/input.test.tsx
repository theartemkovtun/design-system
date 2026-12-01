import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

import { Input } from "./input"

describe("Input", () => {
  it("accepts typed text", async () => {
    render(<Input aria-label="Name" />)
    const input = screen.getByRole("textbox", { name: "Name" })
    await userEvent.type(input, "Ada")
    expect(input).toHaveValue("Ada")
  })

  it("forwards native props", () => {
    render(<Input aria-label="Email" type="email" disabled />)
    const input = screen.getByLabelText("Email")
    expect(input).toHaveAttribute("type", "email")
    expect(input).toBeDisabled()
  })
})
