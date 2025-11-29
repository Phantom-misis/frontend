import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/analyses/$analysisId/clusters")({
  component: RouteComponent
})

function RouteComponent() {
  return <div>Hello "/analysis/$analysisId/graph"!</div>
}
