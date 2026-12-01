import { render, screen } from "@testing-library/react"

import { Input } from "./input"
import { Label } from "./label"

describe("Label", () => {
  it("names its control", () => {
    render(
      <>
        <Label htmlFor="email">Email</Label>
        <Input id="email" />
      </>,
    )
    expect(screen.getByLabelText("Email")).toBeInTheDocument()
  })
})
