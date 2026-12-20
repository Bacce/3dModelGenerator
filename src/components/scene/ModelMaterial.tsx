import { useDisplayMode } from './displayMode'

const WIREFRAME_COLOR = '#7c9cff'

/** Surface treatment follows the viewport display mode. */
export function ModelMaterial() {
  const mode = useDisplayMode()

  if (mode === 'wireframe') {
    return <meshBasicMaterial color={WIREFRAME_COLOR} wireframe />
  }

  // Face colors come from the geometry's per-vertex `color` attribute.
  return (
    <meshStandardMaterial
      vertexColors
      roughness={0.75}
      metalness={0}
    />
  )
}
