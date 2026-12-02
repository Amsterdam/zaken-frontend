import { render, screen } from "@testing-library/react"
import DecisionSummon, { type Workflow } from "../DecisionSummon"

const summons = vi.hoisted(() => ({
  current: {} as { data?: object; isLoading: boolean },
}))

vi.mock("@/api/hooks", () => ({ useSummonsByCaseId: () => summons.current }))

const NONE = "Geen aanschrijving aanwezig"

const results = [
  {
    id: 6,
    type_name: "Voornemen boete",
    persons: [
      {
        first_name: "Anna",
        last_name: "Bakker",
        person_role: "PERSON_ROLE_OWNER",
      },
    ],
  },
  {
    id: 7,
    type_name: "Sluiting",
    persons: [
      {
        first_name: "Jan",
        preposition: "de",
        last_name: "Vries",
        person_role: "PERSON_ROLE_OWNER",
      },
      {
        first_name: "Piet",
        last_name: "Jansen",
        person_role: "PERSON_ROLE_RESIDENT",
      },
    ],
  },
]

const task = (caseUserTaskId: number, summonId: number) => ({
  case_user_task_id: caseUserTaskId,
  form_variables: { summon_id: { value: summonId } },
})
// The task of the form is in the second workflow.
const workflows = [
  { tasks: [task(33, 6)] },
  { tasks: [task(34, 7)] },
] as unknown as Workflow[]

const renderSummon = (caseUserTaskId = "34", isLoadingCase = false) =>
  render(
    <DecisionSummon
      caseId={12}
      caseUserTaskId={caseUserTaskId}
      workflows={workflows}
      isLoadingCase={isLoadingCase}
    />,
  )

describe("DecisionSummon", () => {
  beforeEach(() => {
    summons.current = { data: { results }, isLoading: false }
  })

  it("shows the summon of the task, and who it was sent to", () => {
    renderSummon()

    expect(screen.getByText("Sluiting")).toBeTruthy()
    expect(screen.getByText(/^Jan de Vries/).textContent).toBe(
      "Jan de Vries (Eigenaar)\nPiet Jansen (Bewoner)",
    )
    // Not the summon of another task.
    expect(screen.queryByText("Voornemen boete")).toBeNull()
    expect(screen.queryByText(NONE)).toBeNull()
  })

  it("says so when the task has no summon", () => {
    renderSummon("35")

    expect(screen.getByText(NONE)).toBeTruthy()
    expect(screen.queryByText("Sluiting")).toBeNull()
  })

  it("does not say there is none while loading", () => {
    summons.current = { data: undefined, isLoading: true }
    renderSummon()

    expect(screen.queryByText(NONE)).toBeNull()
  })

  it("does not say there is none while the case is loading", () => {
    // The summons are there, but not yet which one belongs to the task.
    renderSummon("35", true)

    expect(screen.queryByText(NONE)).toBeNull()
  })
})
