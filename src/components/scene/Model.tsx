import type { ModelParams } from '../../model/types'
import { CornerSlope } from './CornerSlope'
import { Cube } from './Cube'
import { InternalSlope } from './InternalSlope'
import { Pyramid } from './Pyramid'
import { Slope } from './Slope'

interface ModelProps {
  params: ModelParams
}

export function Model({ params }: ModelProps) {
  switch (params.shape) {
    case 'cube':
      return <Cube params={params} />
    case 'slope':
      return <Slope params={params} />
    case 'internal-slope':
      return <InternalSlope params={params} />
    case 'corner-slope':
      return <CornerSlope params={params} />
    case 'pyramid':
      return <Pyramid params={params} />
  }
}
