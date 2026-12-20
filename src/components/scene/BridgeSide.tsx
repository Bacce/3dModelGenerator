import { useMemo } from 'react'
import type { FaceColors, ModelDimensions } from '../../model/types'
import { buildBridgeSideGeometry } from './geometry'
import { ModelMesh } from './ModelMesh'

interface BridgeSideProps {
  params: ModelDimensions
  faceColors: FaceColors
}

export function BridgeSide({ params, faceColors }: BridgeSideProps) {
  const { width, height, depth, heightDifference } = params
  const geometry = useMemo(
    () => buildBridgeSideGeometry(width, height, depth, heightDifference),
    [width, height, depth, heightDifference],
  )

  return <ModelMesh geometry={geometry} faceColors={faceColors} />
}
