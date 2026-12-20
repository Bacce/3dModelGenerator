import { useMemo } from 'react'
import type * as THREE from 'three'
import type { FaceColors } from '../../model/types'
import { useDisplayMode } from './displayMode'
import { applyFaceColors, greyscaleFaceColors } from './faceColors'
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
  const mode = useDisplayMode()
  // Flat preview is a greyscale render; textured keeps the configured hues.
  const shownColors = useMemo(
    () => (mode === 'flat' ? greyscaleFaceColors(faceColors) : faceColors),
    [mode, faceColors],
  )

  const coloredGeometry = useMemo(() => {
    applyFaceColors(geometry, shownColors)
    return geometry
  }, [geometry, shownColors])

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
