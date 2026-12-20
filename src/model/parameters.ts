import type {
  FaceColors,
  ModelDimensions,
  ModelParams,
  ShapeType,
} from './types'

export interface ShapeDefinition {
  type: ShapeType
  label: string
}

/** Every shape the generator can build. Add the type, the label, and a scene component. */
export const SHAPES: readonly ShapeDefinition[] = [
  { type: 'cube', label: 'Cube' },
  { type: 'slope', label: 'Slope' },
  { type: 'internal-slope', label: 'Internal Slope' },
  { type: 'corner-slope', label: 'Corner Slope' },
  { type: 'pyramid', label: 'Pyramid' },
]

export interface ParameterDefinition {
  key: keyof ModelDimensions
  /** Axial caption shown above the input. */
  axis: 'X' | 'Y' | 'Z'
  /** Accessible name for the input. */
  label: string
  min: number
  max: number
  step: number
}

/**
 * Single source of truth for the editable numeric parameters.
 * Adding a parameter = extend `ModelDimensions` and append a definition here;
 * the control panel and the scene pick it up automatically.
 */
export const PARAMETERS: readonly ParameterDefinition[] = [
  { key: 'width', axis: 'X', label: 'Width (X)', min: 0.1, max: 10, step: 0.1 },
  { key: 'height', axis: 'Y', label: 'Height (Y)', min: 0.1, max: 10, step: 0.1 },
  { key: 'depth', axis: 'Z', label: 'Depth (Z)', min: 0.1, max: 10, step: 0.1 },
]

export interface FaceColorDefinition {
  key: keyof FaceColors
  label: string
}

/** Editable face colors; the control panel renders one picker per entry. */
export const FACE_COLOR_DEFINITIONS: readonly FaceColorDefinition[] = [
  { key: 'top', label: 'Top' },
  { key: 'bottom', label: 'Bottom' },
  { key: 'side', label: 'Sides' },
]

export const DEFAULT_PARAMS: ModelParams = {
  shape: 'cube',
  width: 1,
  height: 1,
  depth: 1,
  faceColors: {
    top: '#4caf50',
    bottom: '#8b5e34',
    side: '#8b5e34',
  },
}
