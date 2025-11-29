import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/analyses/$analysisId/statistics')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/analysis/$analysisId/statistics"!</div>
}
