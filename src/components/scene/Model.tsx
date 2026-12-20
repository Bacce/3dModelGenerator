import type { ModelParams } from '../../model/types'
import { Bridge } from './Bridge'
import { BridgeSide } from './BridgeSide'
import { BridgeSideInverse } from './BridgeSideInverse'
import { CornerSlope } from './CornerSlope'
import { Cube } from './Cube'
import { InternalSlope } from './InternalSlope'
import { Pyramid } from './Pyramid'
import { Slope } from './Slope'

interface ModelProps {
  params: ModelParams
}

export function Model({ params }: ModelProps) {
  const faceColors = params.faceColors

  switch (params.shape) {
    case 'cube':
      return <Cube params={params} faceColors={faceColors} />
    case 'slope':
      return <Slope params={params} faceColors={faceColors} />
    case 'internal-slope':
      return <InternalSlope params={params} faceColors={faceColors} />
    case 'corner-slope':
      return <CornerSlope params={params} faceColors={faceColors} />
    case 'pyramid':
      return <Pyramid params={params} faceColors={faceColors} />
    case 'bridge':
      return <Bridge params={params} faceColors={faceColors} />
    case 'bridge-side':
      return <BridgeSide params={params} faceColors={faceColors} />
    case 'bridge-side-inverse':
      return <BridgeSideInverse params={params} faceColors={faceColors} />
  }
}
