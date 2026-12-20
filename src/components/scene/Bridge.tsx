import { useMemo } from 'react'
import type { FaceColors, ModelDimensions } from '../../model/types'
import { buildBridgeGeometry } from './geometry'
import { ModelMesh } from './ModelMesh'

interface BridgeProps {
  params: ModelDimensions
  faceColors: FaceColors
}

export function Bridge({ params, faceColors }: BridgeProps) {
  const { width, height, depth, heightDifference } = params
  const geometry = useMemo(
    () => buildBridgeGeometry(width, height, depth, heightDifference),
    [width, height, depth, heightDifference],
  )

  return <ModelMesh geometry={geometry} faceColors={faceColors} />
}
