export type ShapeType =
  | 'cube'
  | 'slope'
  | 'internal-slope'
  | 'corner-slope'
  | 'pyramid'
  | 'bridge'
  | 'bridge-side'
  | 'bridge-side-inverse'

/** Editable dimensions. All but `heightDifference` apply to every shape. */
export interface ModelDimensions {
  /** Size along X, in world units. */
  width: number
  /** Size along Y, in world units. */
  height: number
  /** Size along Z, in world units. */
  depth: number
  /**
   * Bridge and bridge side only: how far the -X end is lifted above the
   * ground, in world units. The +X end stays on the ground, so the top and
   * the underside both slope by this much. 0 makes the bridge identical to a
   * cube.
   */
  heightDifference: number
}

/** CSS color per face orientation, split by the surface normal's Y component. */
export interface FaceColors {
  top: string
  bottom: string
  side: string
}

export interface ModelParams extends ModelDimensions {
  shape: ShapeType
  /** Mirror the built model across the YZ plane (X -> -X). */
  mirrorX: boolean
  /** Mirror the built model vertically, flipped in place (Y -> maxY - Y). */
  mirrorY: boolean
  /** Mirror the built model across the XY plane (Z -> -Z). */
  mirrorZ: boolean
  faceColors: FaceColors
}
