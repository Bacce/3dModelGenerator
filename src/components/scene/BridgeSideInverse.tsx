import { useMemo } from 'react'
import type { FaceColors, ModelDimensions } from '../../model/types'
import { buildBridgeSideInverseGeometry } from './geometry'
import { ModelMesh } from './ModelMesh'

interface BridgeSideInverseProps {
  params: ModelDimensions
  faceColors: FaceColors
}

export function BridgeSideInverse({
  params,
  faceColors,
}: BridgeSideInverseProps) {
  const { width, height, depth, heightDifference } = params
  const geometry = useMemo(
    () =>
      buildBridgeSideInverseGeometry(width, height, depth, heightDifference),
    [width, height, depth, heightDifference],
  )

  return <ModelMesh geometry={geometry} faceColors={faceColors} />
}
