import * as THREE from 'three'
import type { FaceColors } from '../../model/types'

/**
 * A face counts as top/bottom when its normal points up/down this strongly.
 * Everything else — vertical walls and slopes shallow enough — is a side.
 */
const AXIS_THRESHOLD = 0.5

/** Rec. 709 luminance weights, applied in linear-sRGB. */
const LUMINANCE = [0.2126, 0.7152, 0.0722] as const

function toGreyscale(css: string): string {
  const { r, g, b } = new THREE.Color(css)
  const luminance = LUMINANCE[0] * r + LUMINANCE[1] * g + LUMINANCE[2] * b
  return new THREE.Color(luminance, luminance, luminance).getStyle()
}

/**
 * Greyscale twin of the face colors, used by the flat preview. Keeps the
 * orientation shading (top/bottom/side) but drops every hue.
 */
export function greyscaleFaceColors(colors: FaceColors): FaceColors {
  return {
    top: toGreyscale(colors.top),
    bottom: toGreyscale(colors.bottom),
    side: toGreyscale(colors.side),
  }
}

/**
 * Writes one color per vertex into the geometry's `color` attribute, picking
 * the color from the flat face normal. Reuses the existing attribute when the
 * vertex count matches so repeated applies do not reallocate.
 */
export function applyFaceColors(
  geometry: THREE.BufferGeometry,
  colors: FaceColors,
): void {
  const normals = geometry.getAttribute('normal')
  if (!normals) return

  const count = normals.count
  let attribute = geometry.getAttribute('color')
  if (!attribute || attribute.count !== count) {
    attribute = new THREE.BufferAttribute(new Float32Array(count * 3), 3)
    geometry.setAttribute('color', attribute)
  }

  const array = attribute.array as Float32Array
  const top = new THREE.Color(colors.top)
  const bottom = new THREE.Color(colors.bottom)
  const side = new THREE.Color(colors.side)

  for (let index = 0; index < count; index += 1) {
    const ny = normals.getY(index)
    const color = ny > AXIS_THRESHOLD ? top : ny < -AXIS_THRESHOLD ? bottom : side
    const base = index * 3
    array[base] = color.r
    array[base + 1] = color.g
    array[base + 2] = color.b
  }

  attribute.needsUpdate = true
}
