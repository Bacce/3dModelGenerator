import { useMemo } from 'react'
import * as THREE from 'three'
import type { FaceColors, ModelDimensions } from '../../model/types'
import { ModelMesh } from './ModelMesh'

interface SlopeProps {
  params: ModelDimensions
  faceColors: FaceColors
}

/**
 * Wedge: rectangular base (width × depth) on the ground, triangular
 * cross-section rising from the +X edge to full height at the -X edge.
 */
export function Slope({ params, faceColors }: SlopeProps) {
  const { width, height, depth } = params

  const geometry = useMemo(() => {
    const profile = new THREE.Shape()
    profile.moveTo(-width / 2, 0)
    profile.lineTo(width / 2, 0)
    profile.lineTo(-width / 2, height)
    profile.closePath()
    const extruded = new THREE.ExtrudeGeometry(profile, {
      depth,
      bevelEnabled: false,
    })
    // ExtrudeGeometry grows along +Z from 0; centre it on the Z axis.
    extruded.translate(0, 0, -depth / 2)
    return extruded
  }, [width, height, depth])

  return <ModelMesh geometry={geometry} faceColors={faceColors} />
}
