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

export interface ModelParams extends ModelDimensions {
  shape: ShapeType
}
