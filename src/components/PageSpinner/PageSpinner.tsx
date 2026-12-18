import { AmsterdamCrossSpinner } from "@amsterdam/ee-ads-rhf"
import styles from "./PageSpinner.module.css"

/**
 * The spinner for a whole page that is loading: the crosses of Amsterdam
 * from ee-ads-rhf, in the middle of the page.
 */
export function PageSpinner() {
  return (
    <AmsterdamCrossSpinner
      label="De pagina wordt geladen"
      className={styles.pageSpinner}
    />
  )
}
