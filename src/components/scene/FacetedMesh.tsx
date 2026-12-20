import type { FacetedGeometry } from './geometry'
import { ModelMaterial } from './ModelMaterial'

interface FacetedMeshProps extends FacetedGeometry {
  castShadow?: boolean
}

export function FacetedMesh({
  positions,
  normals,
  castShadow = true,
}: FacetedMeshProps) {
  return (
    <mesh castShadow={castShadow} receiveShadow>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-normal" args={[normals, 3]} />
      </bufferGeometry>
      <ModelMaterial />
    </mesh>
  )
}
