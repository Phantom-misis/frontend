import { AnalysesOverview } from "@/widgets/analyses/overview"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/analyses/$analysisId/")({
  component: AnalysisDashboard
})

function AnalysisDashboard() {
  const { analysisId } = Route.useParams()

  return (
    <div className="flex flex-col gap-8 w-full max-w-7xl">
      {/* Action Section */}
      <section className="flex flex-col gap-4">
        <AnalysesOverview analysisId={analysisId} />
      </section>
    </div>
  )
}
