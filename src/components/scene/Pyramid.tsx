import { useMemo } from 'react'
import type { FaceColors, ModelDimensions } from '../../model/types'
import { buildPyramidGeometry } from './geometry'
import { ModelMesh } from './ModelMesh'

interface PyramidProps {
  params: ModelDimensions
  faceColors: FaceColors
}

export function Pyramid({ params, faceColors }: PyramidProps) {
  const { width, height, depth } = params
  const geometry = useMemo(
    () => buildPyramidGeometry(width, height, depth),
    [width, height, depth],
  )

  return <ModelMesh geometry={geometry} faceColors={faceColors} />
}
