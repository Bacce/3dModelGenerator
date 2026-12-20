import { useMemo } from 'react'
import type * as THREE from 'three'
import type { FaceColors } from '../../model/types'
import { applyFaceColors } from './faceColors'
import { mirrorGeometry } from './geometry'
import { ModelMaterial } from './ModelMaterial'
import { useMirrorX, useMirrorY, useMirrorZ } from './mirrorMode'

interface ModelMeshProps {
  /** Ground-based geometry; the model sits on y = 0. */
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
  const mirrorX = useMirrorX()
  const mirrorY = useMirrorY()
  const mirrorZ = useMirrorZ()

  const orientedGeometry = useMemo(
    () => mirrorGeometry(geometry, { x: mirrorX, y: mirrorY, z: mirrorZ }),
    [geometry, mirrorX, mirrorY, mirrorZ],
  )

  const coloredGeometry = useMemo(() => {
    applyFaceColors(orientedGeometry, faceColors)
    return orientedGeometry
  }, [orientedGeometry, faceColors])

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
