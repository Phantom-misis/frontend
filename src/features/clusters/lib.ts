export function generateClusterColor(clusterId: number) {
  const hue = (clusterId * 137.508) % 360
  return `hsl(${hue}, 70%, 60%)`
}
