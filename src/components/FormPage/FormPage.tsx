import { type ReactNode } from "react"
import {
  type FieldValues,
  type SubmitHandler,
  type UseFormReturn,
  useFormState,
} from "react-hook-form"
import {
  ActionGroup,
  Button,
  Column,
  Grid,
  Heading,
  type GridCellProps,
  InvalidFormAlert,
  Row,
} from "@amsterdam/design-system-react"
import { FormProvider } from "@amsterdam/ee-ads-rhf"
import { DefaultLayout } from "@/components/DefaultLayout/DefaultLayout"
import { PageHeading } from "@/components/PageHeading/PageHeading"
import { mapErrorsToAlert } from "@/shared/mapErrorsToAlert"

type Props<T extends FieldValues> = {
  title: string
  /** Beside the title, on the right: e.g. the address the form is about. */
  titleAside?: ReactNode
  /** The react-hook-form form the fields (the children) belong to. */
  form: UseFormReturn<T>
  onSubmit: SubmitHandler<T>
  submitText: string
  /** While saving: the submit button is off and says so. */
  isPending?: boolean
  /** The text of the submit button while pending, e.g. while checking a file. */
  pendingText?: string
  /**
   * Where the second button ("Annuleren") goes. Without it there is no second
   * button, e.g. on the first step of a form of several steps.
   */
  onCancel?: () => void
  /** The text of that button, e.g. "Vorige stap" in a form of several steps. */
  cancelText?: string
  /** What to know before filling in the form, above the white area. */
  intro?: ReactNode
  /** What the form is about (e.g. which case), at the top of the white area. */
  summary?: ReactNode
  /**
   * What helps to fill in the form (e.g. an explanation), in a white
   * area of its own: beside the form on a wide window, above it otherwise.
   */
  aside?: ReactNode
  /**
   * How many columns of the white area the fields and buttons take. By default
   * half on a wider window: fields are narrower than the area they are in. A
   * form with a table or other wide content can take more, e.g. "all".
   */
  span?: GridCellProps["span"]
  /** The fields of the form (@amsterdam/ee-ads-rhf). */
  children: ReactNode
}

/**
 * The page of a form: the title, and in a white area what the form is about
 * and the form (react-hook-form), with below the fields the button that saves
 * and (if there is an onCancel) "Annuleren". What is wrong after a try to save is listed above the
 * white area, with links to the fields, and said at each field.
 */
export function FormPage<T extends FieldValues>({
  title,
  titleAside,
  form,
  onSubmit,
  submitText,
  isPending = false,
  pendingText = "Bezig met opslaan…",
  onCancel,
  cancelText = "Annuleren",
  intro,
  summary,
  aside,
  span = { narrow: 4, medium: 6, wide: 6 },
  children,
}: Props<T>) {
  const { errors } = useFormState({ control: form.control })
  const alertErrors = mapErrorsToAlert(errors)

  const content = (
    <Column gap="x-large">
      {summary}
      <FormProvider form={form} onSubmit={onSubmit}>
        {/* The fields are narrower than the white area they are in. */}
        <Grid className="grid-in-cell">
          <Grid.Cell span={span} appearance="transparent">
            <Column gap="large">
              {children}
              {/* In a block of its own, or the column stretches the buttons. */}
              <div>
                <ActionGroup>
                  <Button type="submit" disabled={isPending}>
                    {isPending ? pendingText : submitText}
                  </Button>
                  {onCancel && (
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={onCancel}
                    >
                      {cancelText}
                    </Button>
                  )}
                </ActionGroup>
              </div>
            </Column>
          </Grid.Cell>
        </Grid>
      </FormProvider>
    </Column>
  )

  return (
    <DefaultLayout>
      {titleAside ? (
        <PageHeading>
          <Row align="between" alignVertical="center" wrap>
            <Heading level={1}>{title}</Heading>
            {titleAside}
          </Row>
        </PageHeading>
      ) : (
        <PageHeading title={title} />
      )}
      {intro && (
        <Grid.Cell span="all" appearance="transparent">
          {intro}
        </Grid.Cell>
      )}
      {alertErrors.length > 0 && (
        <Grid.Cell span="all" appearance="transparent">
          <InvalidFormAlert errors={alertErrors} headingLevel={2} />
        </Grid.Cell>
      )}
      {aside ? (
        // Rows of its own, so the alert above does not move the cells.
        <Grid.Subgrid span="all">
          <Grid.Cell
            as="aside"
            span={{ narrow: 4, medium: 8, wide: 4 }}
            start={{ narrow: 1, medium: 1, wide: 9 }}
            rowStart={1}
          >
            {aside}
          </Grid.Cell>
          <Grid.Cell
            span={{ narrow: 4, medium: 8, wide: 8 }}
            start={1}
            rowStart={{ narrow: 2, medium: 2, wide: 1 }}
          >
            {content}
          </Grid.Cell>
        </Grid.Subgrid>
      ) : (
        <Grid.Cell span="all">{content}</Grid.Cell>
      )}
    </DefaultLayout>
  )
}
