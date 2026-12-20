import { useMemo } from 'react'
import type { FaceColors, ModelDimensions } from '../../model/types'
import { buildInternalSlopeGeometry } from './geometry'
import { ModelMesh } from './ModelMesh'

interface InternalSlopeProps {
  params: ModelDimensions
  faceColors: FaceColors
}

export function InternalSlope({ params, faceColors }: InternalSlopeProps) {
  const { width, height, depth } = params
  const geometry = useMemo(
    () => buildInternalSlopeGeometry(width, height, depth),
    [width, height, depth],
  )

  return <ModelMesh geometry={geometry} faceColors={faceColors} />
}
