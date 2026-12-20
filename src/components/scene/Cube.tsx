import type { ModelDimensions } from '../../model/types'
import { ModelMaterial } from './ModelMaterial'

interface CubeProps {
  params: ModelDimensions
}

export function Cube({ params }: CubeProps) {
  const { width, height, depth } = params

  return (
    <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={[width, height, depth]} />
      <ModelMaterial />
    </mesh>
  )
}
