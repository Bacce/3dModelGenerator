import { OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import type { ModelParams } from '../../model/types'
import { Model } from '../scene/Model'
import './Viewport.css'

interface ViewportProps {
  params: ModelParams
}

export function Viewport({ params }: ViewportProps) {
  return (
    <Canvas
      className="viewport__canvas"
      shadows
      camera={{ position: [3, 2.5, 4], fov: 45 }}
    >
      <color attach="background" args={['#14161b']} />
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[5, 8, 4]}
        intensity={2}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <Model params={params} />
      <gridHelper args={[20, 20, '#3a3f4b', '#262a33']} />
      <axesHelper args={[1.5]} />
      <OrbitControls makeDefault />
    </Canvas>
  )
}
