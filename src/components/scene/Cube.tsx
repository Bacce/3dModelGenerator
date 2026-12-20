import { useMemo } from 'react'
import type { FaceColors, ModelDimensions } from '../../model/types'
import { buildCubeGeometry } from './geometry'
import { ModelMesh } from './ModelMesh'

interface CubeProps {
  params: ModelDimensions
  faceColors: FaceColors
}

export function Cube({ params, faceColors }: CubeProps) {
  const { width, height, depth } = params
  const geometry = useMemo(
    () => buildCubeGeometry(width, height, depth),
    [width, height, depth],
  )

  return <ModelMesh geometry={geometry} faceColors={faceColors} />
}
