import { Html, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { useState } from 'react'
import type { ModelParams } from '../../model/types'
import { DisplayModeContext, type DisplayMode } from '../scene/displayMode'
import { Model } from '../scene/Model'
import { DisplayModeSelector } from './DisplayModeSelector'
import './Viewport.css'

interface ViewportProps {
  params: ModelParams
}

const AXIS_LENGTH = 1.5

interface AxisLabel {
  label: string
  position: [number, number, number]
  axis: 'x' | 'y' | 'z'
}

const AXES: AxisLabel[] = [
  { label: 'X', position: [AXIS_LENGTH + 0.15, 0, 0], axis: 'x' },
  { label: 'Y', position: [0, AXIS_LENGTH + 0.15, 0], axis: 'y' },
  { label: 'Z', position: [0, 0, AXIS_LENGTH + 0.15], axis: 'z' },
]

function AxisLabels() {
  return AXES.map(({ label, position, axis }) => (
    <Html
      key={label}
      position={position}
      center
      pointerEvents="none"
      wrapperClass="viewport__axis"
      className={`viewport__axis-label viewport__axis-label--${axis}`}
    >
      {label}
    </Html>
  ))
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
          <Model params={params} />
        </DisplayModeContext>
        <gridHelper args={[20, 20, '#3a3f4b', '#262a33']} />
        <axesHelper args={[AXIS_LENGTH]} />
        <AxisLabels />
        <OrbitControls makeDefault />
      </Canvas>
      <div className="viewport__display-mode">
        <DisplayModeSelector value={displayMode} onChange={setDisplayMode} />
      </div>
    </>
  )
}
