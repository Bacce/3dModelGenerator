import { useMemo } from 'react'
import * as THREE from 'three'
import type { ModelDimensions } from '../../model/types'
import { ModelMaterial } from './ModelMaterial'

interface SlopeProps {
  params: ModelDimensions
}

/**
 * Wedge: rectangular base (width × depth) on the ground, triangular
 * cross-section rising from the +X edge to full height at the -X edge.
 */
export function Slope({ params }: SlopeProps) {
  const { width, height, depth } = params

  const geometryArgs = useMemo<[THREE.Shape, THREE.ExtrudeGeometryOptions]>(
    () => {
      const profile = new THREE.Shape()
      profile.moveTo(-width / 2, 0)
      profile.lineTo(width / 2, 0)
      profile.lineTo(-width / 2, height)
      profile.closePath()
      return [profile, { depth, bevelEnabled: false }]
    },
    [width, height, depth],
  )

  return (
    <mesh position={[0, 0, -depth / 2]} castShadow receiveShadow>
      <extrudeGeometry args={geometryArgs} />
      <ModelMaterial />
    </mesh>
  )
}
