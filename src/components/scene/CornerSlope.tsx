import { useMemo } from 'react'
import type { ModelDimensions } from '../../model/types'
import { FacetedMesh } from './FacetedMesh'
import { buildCornerSlopeGeometry } from './geometry'

interface CornerSlopeProps {
  params: ModelDimensions
}

export function CornerSlope({ params }: CornerSlopeProps) {
  const { width, height, depth } = params
  const geometry = useMemo(
    () => buildCornerSlopeGeometry(width, height, depth),
    [width, height, depth],
  )

  return <FacetedMesh {...geometry} />
}
