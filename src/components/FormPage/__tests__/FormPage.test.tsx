import "@/router/routes"
import { type ReactNode } from "react"
import { render, screen, within } from "@testing-library/react"
import { useForm } from "react-hook-form"
import { MemoryRouter } from "react-router"
import { FormPage } from "../FormPage"

vi.mock("@/api/hooks", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  useUsersMe: () => ({ data: { permissions: [] } }),
}))

vi.mock("react-oidc-context", () => ({
  useAuth: () => ({ signoutRedirect: vi.fn() }),
}))

type PageProps = {
  withCancel?: boolean
  titleAside?: ReactNode
  aside?: ReactNode
}

const Page = ({ withCancel = true, titleAside, aside }: PageProps) => {
  const form = useForm()
  return (
    <FormPage
      title="Resultaat besluit"
      titleAside={titleAside}
      aside={aside}
      form={form}
      onSubmit={vi.fn()}
      submitText="Opslaan"
      onCancel={withCancel ? vi.fn() : undefined}
    >
      <p>Velden</p>
    </FormPage>
  )
}

describe("FormPage", () => {
  it("shows the breadcrumbs once, in the cell of the title", () => {
    render(
      <MemoryRouter initialEntries={["/zaken/12/besluit/34"]}>
        <Page />
      </MemoryRouter>,
    )

    const breadcrumbs = screen.getAllByRole("navigation", {
      name: "Kruimelpad",
    })
    expect(breadcrumbs).toHaveLength(1)
    const heading = screen.getByRole("heading", {
      level: 1,
      name: "Resultaat besluit",
    })
    expect(heading.parentElement).toBe(breadcrumbs[0].parentElement)
  })

  it("shows no second button without onCancel", () => {
    render(
      <MemoryRouter initialEntries={["/zaken/12/besluit/34"]}>
        <Page withCancel={false} />
      </MemoryRouter>,
    )

    expect(screen.getAllByRole("button").map((b) => b.textContent)).toEqual([
      "Opslaan",
    ])
  })

  it("shows what belongs to the title next to it, below the breadcrumbs", () => {
    render(
      <MemoryRouter initialEntries={["/zaken/12/besluit/34"]}>
        <Page titleAside={<p>Amstel 1</p>} />
      </MemoryRouter>,
    )

    const heading = screen.getByRole("heading", {
      level: 1,
      name: "Resultaat besluit",
    })
    expect(screen.getByText("Amstel 1").parentElement).toBe(
      heading.parentElement,
    )
    expect(
      screen.getAllByRole("navigation", { name: "Kruimelpad" }),
    ).toHaveLength(1)
  })

  it("shows the aside in an area of its own, read before the form", () => {
    render(
      <MemoryRouter initialEntries={["/zaken/12/besluit/34"]}>
        <Page aside={<p>Uitleg</p>} />
      </MemoryRouter>,
    )

    const aside = screen.getByRole("complementary")
    expect(within(aside).getByText("Uitleg")).toBeTruthy()
    const fields = screen.getByText("Velden")
    expect(aside.contains(fields)).toBe(false)
    expect(
      aside.compareDocumentPosition(fields) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  })

  it("has no aside when there is nothing to show in it", () => {
    render(
      <MemoryRouter initialEntries={["/zaken/12/besluit/34"]}>
        <Page />
      </MemoryRouter>,
    )

    expect(screen.queryByRole("complementary")).toBeNull()
  })
})
