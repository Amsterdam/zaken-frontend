import { type ComponentProps } from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import { ToastProvider } from "@/components/toasts/ToastProvider"
import { CaseAddress } from "../CaseAddress"

type Address = NonNullable<ComponentProps<typeof CaseAddress>["address"]>

const address = {
  bag_id: "0363010000000001",
  full_address: "Amstel 1-H, 1011PN Amsterdam",
} as Address

const writeText = vi.fn()

const renderAddress = (props: ComponentProps<typeof CaseAddress>) =>
  render(
    <MemoryRouter>
      <ToastProvider>
        <CaseAddress {...props} />
      </ToastProvider>
    </MemoryRouter>,
  )

const copyButton = () =>
  screen.queryByRole("button", { name: "Adres kopiëren" })

describe("CaseAddress", () => {
  beforeEach(() => {
    writeText.mockReset().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    })
  })

  it("links to the page of the address, in the same tab", () => {
    renderAddress({ address, isLoading: false })

    const link = screen.getByRole("link", { name: address.full_address })
    expect(link.getAttribute("href")).toBe("/adres/0363010000000001")
    expect(link.getAttribute("target")).toBeNull()
  })

  it("copies the address", async () => {
    renderAddress({ address, isLoading: false })
    fireEvent.click(copyButton()!)

    expect(writeText).toHaveBeenCalledWith(address.full_address)
    expect(await screen.findByText("Adres gekopieerd")).toBeTruthy()
  })

  it.each([
    ["while loading", { address, isLoading: true }],
    ["without an address", { address: undefined, isLoading: false }],
    [
      "without a BAG id",
      { address: { ...address, bag_id: "" }, isLoading: false },
    ],
  ])("shows no link and no button %s", (_, props) => {
    renderAddress(props)

    expect(screen.queryByRole("link")).toBeNull()
    expect(copyButton()).toBeNull()
  })
})
