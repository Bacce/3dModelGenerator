import { useMemo } from 'react'
import type { ModelDimensions } from '../../model/types'
import { FacetedMesh } from './FacetedMesh'
import { buildPyramidGeometry } from './geometry'

interface PyramidProps {
  params: ModelDimensions
}

export function Pyramid({ params }: PyramidProps) {
  const { width, height, depth } = params
  const geometry = useMemo(
    () => buildPyramidGeometry(width, height, depth),
    [width, height, depth],
  )

  return <FacetedMesh {...geometry} />
}
