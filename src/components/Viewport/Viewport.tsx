import { OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { useState } from 'react'
import type { ModelParams } from '../../model/types'
import { DisplayModeContext, type DisplayMode } from '../scene/displayMode'
import { MirrorXContext, MirrorYContext, MirrorZContext } from '../scene/mirrorMode'
import { Model } from '../scene/Model'
import { DisplayModeSelector } from './DisplayModeSelector'
import './Viewport.css'

interface ViewportProps {
  params: ModelParams
}

export function Viewport({ params }: ViewportProps) {
  const [displayMode, setDisplayMode] = useState<DisplayMode>('flat')

  return (
    <>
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
        <DisplayModeContext value={displayMode}>
          <MirrorXContext value={params.mirrorX}>
            <MirrorYContext value={params.mirrorY}>
              <MirrorZContext value={params.mirrorZ}>
                <Model params={params} />
              </MirrorZContext>
            </MirrorYContext>
          </MirrorXContext>
        </DisplayModeContext>
        <gridHelper args={[20, 20, '#3a3f4b', '#262a33']} />
        <axesHelper args={[1.5]} />
        <OrbitControls makeDefault />
      </Canvas>
      <div className="viewport__display-mode">
        <DisplayModeSelector value={displayMode} onChange={setDisplayMode} />
      </div>
    </>
  )
}
