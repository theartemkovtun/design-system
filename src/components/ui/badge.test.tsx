import { render, screen } from "@testing-library/react"

import { Badge } from "./badge"

describe("Badge", () => {
  it("renders its content", () => {
    render(<Badge>Draft</Badge>)
    expect(screen.getByText("Draft")).toHaveAttribute("data-slot", "badge")
  })

  it("merges a custom class", () => {
    render(<Badge className="custom">Draft</Badge>)
    expect(screen.getByText("Draft")).toHaveClass("custom")
  })
})
