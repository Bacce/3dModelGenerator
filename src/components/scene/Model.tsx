import { useMemo } from 'react'
import { buildModelGeometry } from '../../model/geometry'
import type { ModelParams } from '../../model/types'
import { ModelMesh } from './ModelMesh'

interface ModelProps {
  params: ModelParams
}

export function Model({ params }: ModelProps) {
  const geometry = useMemo(() => buildModelGeometry(params), [params])

  return <ModelMesh geometry={geometry} faceColors={params.faceColors} />
}
