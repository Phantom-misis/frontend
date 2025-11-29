import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/analyses/$analysisId/reviews')({
  component: RouteComponent,
  parseParams: (params) => ({
    analysisId: Number(params.analysisId),
  }),
})

function RouteComponent() {
  return <div>Hello "/analysis/$analysisId/entries"!</div>
}
