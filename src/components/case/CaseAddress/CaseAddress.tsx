import { Row, Skeleton, StandaloneLink } from "@amsterdam/design-system-react"
import { MapMarkerIcon } from "@amsterdam/design-system-react-icons"
import { CopyButton } from "@/components/CopyButton/CopyButton"
import { RouterLink } from "@/components/DefaultLayout/RouterLink"

type Props = {
  address?: components["schemas"]["CaseDetail"]["address"]
  isLoading: boolean
}

/** The address of a case, beside the title of a page: a link, and a button to copy it. */
export function CaseAddress({ address, isLoading }: Props) {
  if (isLoading) {
    return (
      <Skeleton style={{ flex: "0 1 20rem" }}>
        <Skeleton.Paragraph lines={1} />
      </Skeleton>
    )
  }
  if (!address?.full_address || !address.bag_id) return null

  return (
    <Row gap="x-small" alignVertical="center">
      {/* The address is the way to the other cases and the details of the address. */}
      <StandaloneLink
        linkComponent={RouterLink}
        href={`/adres/${address.bag_id}`}
        // A map marker: it is an address, not "the next step".
        icon={MapMarkerIcon}
      >
        {address.full_address}
      </StandaloneLink>
      {/* A link is hard to select, so long street names needn't be typed over. */}
      <CopyButton
        text={address.full_address}
        label="Adres kopiëren"
        copiedTitle="Adres gekopieerd"
      />
    </Row>
  )
}
