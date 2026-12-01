import { Paragraph } from "@amsterdam/design-system-react"
import { DocumentIcon } from "@amsterdam/design-system-react-icons"
import { useSummonsByCaseId } from "@/api/hooks"
import { Card } from "@/components/Card/Card"
import { formatPersons } from "@/components/CaseEventTimeline/utils/renderValue.formatters"
import { Description } from "@/components/Description/Description"

export type Workflow = {
  tasks: Tasks.WorkflowTask[]
}

type Props = {
  caseId: components["schemas"]["CaseDetail"]["id"]
  caseUserTaskId: string
  workflows: Workflow[]
  /** The case, with its workflows, is still loading. */
  isLoadingCase: boolean
}

/**
 * The summon a decision follows from: which one, and who it was sent to.
 * Beside the form of the decision.
 */
const DecisionSummon: React.FC<Props> = ({
  caseId,
  caseUserTaskId,
  workflows,
  isLoadingCase,
}) => {
  const { data: summons, isLoading: isLoadingSummons } =
    useSummonsByCaseId(caseId)
  // Which summon it is, is in the case: both are needed to say there is none.
  const isLoading = isLoadingCase || isLoadingSummons

  const task = workflows
    ?.flatMap(({ tasks }) => tasks)
    .find((task) => String(task.case_user_task_id) === caseUserTaskId)

  const summonId = task?.form_variables?.summon_id?.value
  const summon = summons?.results?.find(({ id }) => id === summonId)

  return (
    <Card
      title="Besluit naar aanleiding van"
      icon={DocumentIcon}
      headingLevel={2}
    >
      {!isLoading && !summon ? (
        <Paragraph>Geen aanschrijving aanwezig</Paragraph>
      ) : (
        <Description
          termsWidth="narrow"
          loading={isLoading}
          numLoadingRows={2}
          data={[
            { label: "Aanschrijving", value: summon?.type_name },
            {
              label: "Aangeschrevene(n)",
              // Each person on a line of their own.
              value: summon?.persons
                .map((person) => formatPersons([person]))
                .join("\n"),
            },
          ]}
        />
      )}
    </Card>
  )
}

export default DecisionSummon
