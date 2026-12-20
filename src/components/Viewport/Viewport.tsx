import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef, useState, type RefObject } from 'react'
import * as THREE from 'three'
import type { ModelParams } from '../../model/types'
import { DisplayModeContext, type DisplayMode } from '../scene/displayMode'
import { Model } from '../scene/Model'
import { DisplayModeSelector } from './DisplayModeSelector'
import './Viewport.css'

interface ViewportProps {
  params: ModelParams
}

const AXIS_LENGTH = 1.5

type AxisKey = 'x' | 'y' | 'z'

interface AxisLabel {
  label: string
  position: [number, number, number]
  axis: AxisKey
}

const AXES: AxisLabel[] = [
  { label: 'X', position: [AXIS_LENGTH + 0.15, 0, 0], axis: 'x' },
  { label: 'Y', position: [0, AXIS_LENGTH + 0.15, 0], axis: 'y' },
  { label: 'Z', position: [0, 0, AXIS_LENGTH + 0.15], axis: 'z' },
]

type AxisLabelRefs = Record<AxisKey, RefObject<HTMLDivElement | null>>

/**
 * Projects the axis label anchors to screen space every frame and moves the
 * DOM labels outside the Canvas. Plain DOM beats drei's `<Html>` here: each
 * `<Html>` mounts its own React root, and the first one loses its content.
 */
function AxisLabelProjector({ labelRefs }: { labelRefs: AxisLabelRefs }) {
  const { camera, size } = useThree()
  const projected = useMemo(() => new THREE.Vector3(), [])

  useFrame(() => {
    camera.updateMatrixWorld()
    for (const { position, axis } of AXES) {
      const element = labelRefs[axis].current
      if (!element) continue
      projected.set(...position).project(camera)
      const x = ((projected.x + 1) / 2) * size.width
      const y = ((1 - projected.y) / 2) * size.height
      // oxlint-disable-next-line react/immutability -- DOM labels are owned by Viewport, not Canvas
      element.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      element.style.visibility = projected.z > 1 ? 'hidden' : 'visible'
    }
  })

  return null
}

export function Viewport({ params }: ViewportProps) {
  const [displayMode, setDisplayMode] = useState<DisplayMode>('flat')
  const labelRefs: AxisLabelRefs = {
    x: useRef<HTMLDivElement>(null),
    y: useRef<HTMLDivElement>(null),
    z: useRef<HTMLDivElement>(null),
  }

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
        <AxisLabelProjector labelRefs={labelRefs} />
        <OrbitControls makeDefault />
      </Canvas>
      <div className="viewport__axes">
        {AXES.map(({ label, axis }) => (
          <div
            key={label}
            ref={labelRefs[axis]}
            className={`viewport__axis-label viewport__axis-label--${axis}`}
          >
            {label}
          </div>
        ))}
      </div>
      <div className="viewport__display-mode">
        <DisplayModeSelector value={displayMode} onChange={setDisplayMode} />
      </div>
    </>
  )
}
