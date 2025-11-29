import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/analyses/$analysisId/graph')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/analysis/$analysisId/graph"!</div>
}
