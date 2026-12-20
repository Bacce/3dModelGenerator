import { useMemo } from 'react'
import type { ModelDimensions } from '../../model/types'
import { FacetedMesh } from './FacetedMesh'
import { buildInternalSlopeGeometry } from './geometry'

interface InternalSlopeProps {
  params: ModelDimensions
}

export function InternalSlope({ params }: InternalSlopeProps) {
  const { width, height, depth } = params
  const geometry = useMemo(
    () => buildInternalSlopeGeometry(width, height, depth),
    [width, height, depth],
  )

  return <FacetedMesh {...geometry} />
}
