import { useMemo } from 'react'
import type { FaceColors, ModelDimensions } from '../../model/types'
import { buildCornerSlopeGeometry } from './geometry'
import { ModelMesh } from './ModelMesh'

interface CornerSlopeProps {
  params: ModelDimensions
  faceColors: FaceColors
}

export function CornerSlope({ params, faceColors }: CornerSlopeProps) {
  const { width, height, depth } = params
  const geometry = useMemo(
    () => buildCornerSlopeGeometry(width, height, depth),
    [width, height, depth],
  )

  return <ModelMesh geometry={geometry} faceColors={faceColors} />
}
