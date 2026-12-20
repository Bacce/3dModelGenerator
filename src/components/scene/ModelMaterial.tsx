import { useDisplayMode } from './displayMode'

const MODEL_COLOR = '#7c9cff'

/** Surface treatment follows the viewport display mode. */
export function ModelMaterial() {
  const mode = useDisplayMode()

  if (mode === 'wireframe') {
    return <meshBasicMaterial color={MODEL_COLOR} wireframe />
  }

  // Flat and textured share the shaded material until a real texture exists.
  return (
    <meshStandardMaterial color={MODEL_COLOR} roughness={0.45} metalness={0.1} />
  )
}
