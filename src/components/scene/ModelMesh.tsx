import { useMemo } from 'react'
import type * as THREE from 'three'
import type { FaceColors } from '../../model/types'
import { applyFaceColors } from './faceColors'
import { ModelMaterial } from './ModelMaterial'

interface ModelMeshProps {
  /** Ground-based geometry, already oriented by the mirror settings. */
  geometry: THREE.BufferGeometry
  faceColors: FaceColors
  position?: [number, number, number]
  castShadow?: boolean
}

/** Mesh shared by every shape: colored by face orientation, shaded by display mode. */
export function ModelMesh({
  geometry,
  faceColors,
  position,
  castShadow = true,
}: ModelMeshProps) {
  const coloredGeometry = useMemo(() => {
    applyFaceColors(geometry, faceColors)
    return geometry
  }, [geometry, faceColors])

  return (
    <mesh
      geometry={coloredGeometry}
      position={position}
      castShadow={castShadow}
      receiveShadow
    >
      <ModelMaterial />
    </mesh>
  )
}
