export type ShapeType =
  | 'cube'
  | 'slope'
  | 'internal-slope'
  | 'corner-slope'
  | 'pyramid'

/** Editable dimensions shared by every shape. */
export interface ModelDimensions {
  /** Size along X, in world units. */
  width: number
  /** Size along Y, in world units. */
  height: number
  /** Size along Z, in world units. */
  depth: number
}

/** CSS color per face orientation, split by the surface normal's Y component. */
export interface FaceColors {
  top: string
  bottom: string
  side: string
}

export interface ModelParams extends ModelDimensions {
  shape: ShapeType
  faceColors: FaceColors
}
