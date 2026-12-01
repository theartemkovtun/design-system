import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

import * as pkg from "@/index"

import { Button } from "./button"
import { Spinner, spinnerVariants } from "./spinner"

describe("Spinner", () => {
  it("is exported from the package entry", () => {
    expect(pkg.Spinner).toBe(Spinner)
    expect(pkg.spinnerVariants).toBe(spinnerVariants)
  })

  it("renders one status named Loading by default", () => {
    render(<Spinner />)
    expect(screen.getAllByRole("status")).toHaveLength(1)
    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument()
  })

  it("uses the label prop as its accessible name", () => {
    render(<Spinner label="Loading results" />)
    expect(
      screen.getByRole("status", { name: "Loading results" })
    ).toBeInTheDocument()
    expect(screen.queryByRole("status", { name: "Loading" })).toBeNull()
  })

  it("lets aria-label override label", () => {
    render(<Spinner label="A" aria-label="B" />)
    expect(screen.getByRole("status", { name: "B" })).toBeInTheDocument()
    expect(screen.queryByRole("status", { name: "A" })).toBeNull()
  })

  it("defaults to the md size", () => {
    render(<Spinner />)
    expect(screen.getByRole("status")).toHaveAttribute("data-size", "md")
  })

  it.each(["sm", "md", "lg"] as const)("sets data-size for %s", (size) => {
    render(<Spinner size={size} />)
    expect(screen.getByRole("status")).toHaveAttribute("data-size", size)
  })

  it("renders an svg with data-slot spinner", () => {
    render(<Spinner />)
    const status = screen.getByRole("status")
    expect(status.tagName.toLowerCase()).toBe("svg")
    expect(status).toHaveAttribute("data-slot", "spinner")
  })

  it("is not focusable and is skipped by Tab", async () => {
    const user = userEvent.setup()
    render(
      <>
        <button>Before</button>
        <Spinner />
        <button>After</button>
      </>
    )
    screen.getByRole("button", { name: "Before" }).focus()
    await user.tab()
    expect(screen.getByRole("button", { name: "After" })).toHaveFocus()
    expect(screen.getByRole("status")).not.toHaveAttribute("tabindex")
  })

  it("works inside a disabled Button", () => {
    render(
      <Button disabled>
        <Spinner size="sm" label="Saving" /> Saving…
      </Button>
    )
    const button = screen.getByRole("button")
    expect(button).toBeDisabled()
    const status = screen.getByRole("status", { name: "Saving" })
    expect(button).toContainElement(status)
  })

  it("forwards className and other props", () => {
    render(<Spinner className="text-muted-foreground" data-testid="s" id="x" />)
    const status = screen.getByRole("status")
    expect(status).toHaveClass("text-muted-foreground")
    expect(status).toHaveAttribute("data-testid", "s")
    expect(status).toHaveAttribute("id", "x")
  })

  it("applies the spin animation", () => {
    render(<Spinner />)
    expect(screen.getByRole("status")).toHaveClass("animate-spin")
  })

  it.each(["sm", "md", "lg"] as const)(
    "exposes a named status with no tab stop at size %s",
    (size) => {
      render(<Spinner size={size} />)
      const status = screen.getByRole("status", { name: "Loading" })
      expect(status).not.toHaveAttribute("aria-hidden")
      expect(status).not.toHaveAttribute("tabindex")
    }
  )
})
