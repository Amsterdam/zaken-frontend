import { type Control, useWatch } from "react-hook-form"
import { Column, FieldSet } from "@amsterdam/design-system-react"
import {
  CheckboxControl,
  RadioControl,
  TextAreaControl,
  TextInputControl,
} from "@amsterdam/ee-ads-rhf"
import { NO, type ReportValues, YES } from "./reportValues"

type Props = {
  control: Control<ReportValues>
  /** Whether the report can be about nuisance: for the theme Vakantieverhuur. */
  asksNuisance: boolean
  variant?: "sig" | "external"
}

// How wide a field is, in characters: as wide as what is filled in there.
const NAME_SIZE = 40
const PHONE_SIZE = 12
const EMAIL_SIZE = 40
const SIG_NUMBER_SIZE = 10

/** The fields for a SIG report or an external-team report. */
export const ReportFields: React.FC<Props> = ({
  control,
  asksNuisance,
  variant = "sig",
}) => {
  const anonymous = useWatch({ control, name: "reporter_anonymous" })

  return (
    <>
      {variant === "sig" && (
        <RadioControl<ReportValues>
          name="reporter_anonymous"
          label="Is de melder anoniem?"
          options={[
            { label: "Ja, de melder is anoniem", value: YES },
            { label: "Nee, de melder is niet anoniem", value: NO },
          ]}
          registerOptions={{ required: "Kies of de melder anoniem is." }}
        />
      )}
      {(variant === "external" || anonymous === NO) && (
        <FieldSet
          legend={
            variant === "external"
              ? "Gegevens van de melder"
              : "Gegevens van de melder, voor zover bekend"
          }
        >
          <Column>
            <TextInputControl<ReportValues>
              name="reporter_name"
              label="Naam melder"
              size={NAME_SIZE}
              registerOptions={
                variant === "external"
                  ? { required: "Vul de naam van de melder in." }
                  : undefined
              }
              inFieldSet
            />
            {variant === "external" && (
              <TextInputControl<ReportValues>
                name="external_team_name"
                label="Teamnaam melder"
                size={NAME_SIZE}
                registerOptions={{
                  required: "Vul de naam van het externe team in.",
                }}
                inFieldSet
              />
            )}
            <TextInputControl<ReportValues>
              name="reporter_phone"
              label="Telefoonnummer melder"
              description="Vul 10 cijfers in, zonder spaties of streepjes."
              type="tel"
              size={PHONE_SIZE}
              registerOptions={{
                pattern: {
                  value: /^\s*[0-9]{10}\s*$/,
                  message: "Vul 10 cijfers in, zonder spaties of streepjes.",
                },
              }}
              inFieldSet
            />
            <TextInputControl<ReportValues>
              name="reporter_email"
              label="E-mailadres melder"
              type="email"
              size={EMAIL_SIZE}
              registerOptions={{
                pattern: {
                  value: /^\s*[^\s@]+@[^\s@]+\.[^\s@]+\s*$/,
                  message: "Vul een geldig e-mailadres in.",
                },
              }}
              inFieldSet
            />
          </Column>
        </FieldSet>
      )}
      {variant === "sig" && (
        <TextInputControl<ReportValues>
          name="identification"
          label="SIG-nummer"
          description="Voeg het SIG-meldingsnummer toe om de melding eenvoudig terug te vinden."
          // The keyboard for numbers.
          attributes={{ inputMode: "numeric" }}
          size={SIG_NUMBER_SIZE}
          registerOptions={{
            required: "Vul het SIG-nummer in.",
            pattern: {
              value: /^\s*[1-9]\d*\s*$/,
              message: "Vul het SIG-nummer in als een getal.",
            },
          }}
        />
      )}
      <TextAreaControl<ReportValues>
        name="description_citizenreport"
        label="Korte samenvatting van de melding"
        description="De toezichthouder ziet deze samenvatting ook in TOP."
        rows={4}
        registerOptions={{
          required: "Vul een samenvatting van de melding in.",
        }}
      />
      {asksNuisance && (
        <FieldSet legend="Overlast">
          <CheckboxControl<ReportValues>
            name="nuisance"
            label="De melding gaat over overlast"
            description="Bijvoorbeeld geluid, stank of vuil."
          />
        </FieldSet>
      )}
    </>
  )
}
