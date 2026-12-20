import * as THREE from 'three'
import type { ModelDimensions, ModelParams, ShapeType } from './types'

type Vec3 = readonly [x: number, y: number, z: number]
type Face = readonly [a: number, b: number, c: number]

/**
 * Expands indexed vertices + outward-wound triangles into a non-indexed
 * buffer with one flat normal per face.
 */
function buildFaceted(
  vertices: readonly Vec3[],
  faces: readonly Face[],
): THREE.BufferGeometry {
  const positions = new Float32Array(faces.length * 9)
  const normals = new Float32Array(faces.length * 9)

  faces.forEach(([a, b, c], faceIndex) => {
    const va = vertices[a]
    const vb = vertices[b]
    const vc = vertices[c]

    const abx = vb[0] - va[0]
    const aby = vb[1] - va[1]
    const abz = vb[2] - va[2]
    const acx = vc[0] - va[0]
    const acy = vc[1] - va[1]
    const acz = vc[2] - va[2]

    let nx = aby * acz - abz * acy
    let ny = abz * acx - abx * acz
    let nz = abx * acy - aby * acx
    const length = Math.hypot(nx, ny, nz) || 1
    nx /= length
    ny /= length
    nz /= length

    const offset = faceIndex * 9
    for (const [index, vertex] of [va, vb, vc].entries()) {
      const base = offset + index * 3
      positions[base] = vertex[0]
      positions[base + 1] = vertex[1]
      positions[base + 2] = vertex[2]
      normals[base] = nx
      normals[base + 1] = ny
      normals[base + 2] = nz
    }
  })

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3))
  return geometry
}

/**
 * Mirrors a non-indexed geometry on X, Y and/or Z. X flips about the YZ plane
 * and Z about the XY plane (the shapes are centred on x = 0 and z = 0); Y
 * flips about the XZ plane through the vertical midpoint, so the model stays
 * on the ground. Winding is reversed for an odd number of flips and normals
 * are mirrored, so every face still points out.
 */
export function mirrorGeometry(
  source: THREE.BufferGeometry,
  mirror: Readonly<{ x: boolean; y: boolean; z: boolean }>,
): THREE.BufferGeometry {
  const { x, y, z } = mirror
  if (!x && !y && !z) return source

  const geometry = source.clone()
  geometry.computeBoundingBox()
  const top = geometry.boundingBox?.max.y ?? 0

  const position = geometry.getAttribute('position')
  const normal = geometry.getAttribute('normal')
  for (let index = 0; index < position.count; index += 1) {
    if (x) {
      position.setX(index, -position.getX(index))
      normal.setX(index, -normal.getX(index))
    }
    if (y) {
      position.setY(index, top - position.getY(index))
      normal.setY(index, -normal.getY(index))
    }
    if (z) {
      position.setZ(index, -position.getZ(index))
      normal.setZ(index, -normal.getZ(index))
    }
  }
  position.needsUpdate = true
  normal.needsUpdate = true

  // Each reflection flips the winding; an odd number reverses it.
  const flips = (x ? 1 : 0) + (y ? 1 : 0) + (z ? 1 : 0)
  if (flips % 2 === 1) {
    for (const name of Object.keys(geometry.attributes)) {
      const attribute = geometry.getAttribute(name) as THREE.BufferAttribute
      const { array, count, itemSize } = attribute
      for (let triangle = 0; triangle < count; triangle += 3) {
        const first = (triangle + 1) * itemSize
        const second = (triangle + 2) * itemSize
        for (let component = 0; component < itemSize; component += 1) {
          const temp = array[first + component]
          array[first + component] = array[second + component]
          array[second + component] = temp
        }
      }
      attribute.needsUpdate = true
    }
  }

  return geometry
}

/** Box resting on the ground plane, spanning `height` upwards from y = 0. */
export function buildCubeGeometry(
  width: number,
  height: number,
  depth: number,
): THREE.BufferGeometry {
  const x = width / 2
  const z = depth / 2
  const vertices: Vec3[] = [
    [-x, 0, -z], // 0 base A
    [x, 0, -z], // 1 base B
    [x, 0, z], // 2 base C
    [-x, 0, z], // 3 base D
    [-x, height, -z], // 4 top A
    [x, height, -z], // 5 top B
    [x, height, z], // 6 top C
    [-x, height, z], // 7 top D
  ]

  return buildFaceted(vertices, [
    [0, 1, 2], // bottom
    [0, 2, 3], // bottom
    [4, 6, 5], // top
    [4, 7, 6], // top
    [3, 2, 6], // side +Z
    [3, 6, 7], // side +Z
    [1, 0, 4], // side -Z
    [1, 4, 5], // side -Z
    [2, 1, 5], // side +X
    [2, 5, 6], // side +X
    [0, 3, 7], // side -X
    [0, 7, 4], // side -X
  ])
}

/**
 * Box with one end raised: the -X end sits `heightDifference` above the
 * ground while the +X end rests on it, so top and underside slope in
 * parallel and both ends keep the same `height`. With a zero difference it
 * is a cube.
 */
export function buildBridgeGeometry(
  width: number,
  height: number,
  depth: number,
  heightDifference: number,
): THREE.BufferGeometry {
  const x = width / 2
  const z = depth / 2
  const lift = heightDifference
  const high = lift + height
  const vertices: Vec3[] = [
    [-x, lift, -z], // 0 base A, raised end
    [x, 0, -z], // 1 base B, grounded end
    [x, 0, z], // 2 base C, grounded end
    [-x, lift, z], // 3 base D, raised end
    [-x, high, -z], // 4 top A, raised end
    [x, height, -z], // 5 top B, grounded end
    [x, height, z], // 6 top C, grounded end
    [-x, high, z], // 7 top D, raised end
  ]

  return buildFaceted(vertices, [
    [0, 1, 2], // bottom
    [0, 2, 3], // bottom
    [4, 6, 5], // top slope
    [4, 7, 6], // top slope
    [3, 2, 6], // side +Z
    [3, 6, 7], // side +Z
    [1, 0, 4], // side -Z
    [1, 4, 5], // side -Z
    [2, 1, 5], // side +X
    [2, 5, 6], // side +X
    [0, 3, 7], // side -X
    [0, 7, 4], // side -X
  ])
}

/**
 * Triangular-plan counterpart of the bridge: the plan is a right triangle
 * whose pointy corner sits at -X/-Z and whose grounded edge spans +X, so the
 * base and the top are triangles. Both slope in parallel with the same
 * `heightDifference` lift as the bridge; with zero it is a triangular prism.
 */
export function buildBridgeSideGeometry(
  width: number,
  height: number,
  depth: number,
  heightDifference: number,
): THREE.BufferGeometry {
  const x = width / 2
  const z = depth / 2
  const lift = heightDifference
  const high = lift + height
  const vertices: Vec3[] = [
    [-x, lift, -z], // 0 base apex, raised corner
    [x, 0, -z], // 1 base B, grounded end
    [x, 0, z], // 2 base C, grounded end
    [-x, high, -z], // 3 top apex, raised corner
    [x, height, -z], // 4 top B, grounded end
    [x, height, z], // 5 top C, grounded end
  ]

  return buildFaceted(vertices, [
    [0, 1, 2], // bottom
    [3, 5, 4], // top
    [0, 4, 1], // side -Z
    [0, 3, 4], // side -Z
    [1, 5, 2], // side +X
    [1, 4, 5], // side +X
    [2, 3, 0], // side, hypotenuse
    [2, 5, 3], // side, hypotenuse
  ])
}

/**
 * Vertical mirror of the bridge side: the pointy -X/-Z corner rests on the
 * ground while the full-depth +X edge is lifted by `heightDifference`, so the
 * base and top triangles slope up towards +X. Zero lift gives the same
 * triangular prism as the bridge side.
 */
export function buildBridgeSideInverseGeometry(
  width: number,
  height: number,
  depth: number,
  heightDifference: number,
): THREE.BufferGeometry {
  const x = width / 2
  const z = depth / 2
  const lift = heightDifference
  const high = lift + height
  const vertices: Vec3[] = [
    [-x, 0, -z], // 0 base apex, grounded corner
    [x, lift, -z], // 1 base B, raised end
    [x, lift, z], // 2 base C, raised end
    [-x, height, -z], // 3 top apex, grounded corner
    [x, high, -z], // 4 top B, raised end
    [x, high, z], // 5 top C, raised end
  ]

  return buildFaceted(vertices, [
    [0, 1, 2], // bottom
    [3, 5, 4], // top
    [0, 4, 1], // side -Z
    [0, 3, 4], // side -Z
    [1, 5, 2], // side +X
    [1, 4, 5], // side +X
    [2, 3, 0], // side, hypotenuse
    [2, 5, 3], // side, hypotenuse
  ])
}

/**
 * Square base on the ground with one apex above a base corner.
 * Two faces rise vertically from the walls at that corner, two slope
 * down to the opposite corner.
 */
export function buildCornerSlopeGeometry(
  width: number,
  height: number,
  depth: number,
): THREE.BufferGeometry {
  const x = width / 2
  const z = depth / 2
  const vertices: Vec3[] = [
    [-x, 0, -z], // 0 base A
    [x, 0, -z], // 1 base B
    [x, 0, z], // 2 base C
    [-x, 0, z], // 3 base D
    [-x, height, -z], // 4 apex above A
  ]

  return buildFaceted(vertices, [
    [0, 1, 2], // bottom
    [0, 2, 3], // bottom
    [0, 4, 1], // vertical wall, -Z
    [0, 3, 4], // vertical wall, -X
    [4, 2, 1], // slope +X
    [4, 3, 2], // slope +Z
  ])
}

/**
 * Concave counterpart of the corner slope: full-height square walls at -X
 * and -Z, and two sloped faces dropping from those wall tops inward to the
 * bottom corner at +X/+Z. Bottom and both walls stay rectangular (square
 * when the dimensions match), the slope is internal.
 */
export function buildInternalSlopeGeometry(
  width: number,
  height: number,
  depth: number,
): THREE.BufferGeometry {
  const x = width / 2
  const z = depth / 2
  const vertices: Vec3[] = [
    [-x, 0, -z], // 0 base A
    [x, 0, -z], // 1 base B
    [x, 0, z], // 2 base C, low corner
    [-x, 0, z], // 3 base D
    [-x, height, -z], // 4 wall corner above A
    [x, height, -z], // 5 wall top above B
    [-x, height, z], // 6 wall top above D
  ]

  return buildFaceted(vertices, [
    [0, 1, 2], // bottom
    [0, 2, 3], // bottom
    [0, 4, 5], // wall -Z
    [0, 5, 1], // wall -Z
    [0, 3, 6], // wall -X
    [0, 6, 4], // wall -X
    [4, 2, 5], // slope down to C
    [4, 6, 2], // slope down to C
    [1, 5, 2], // side +X
    [3, 2, 6], // side +Z
  ])
}

/** Square base on the ground with the apex centred above it. */
export function buildPyramidGeometry(
  width: number,
  height: number,
  depth: number,
): THREE.BufferGeometry {
  const x = width / 2
  const z = depth / 2
  const vertices: Vec3[] = [
    [-x, 0, -z], // 0 base A
    [x, 0, -z], // 1 base B
    [x, 0, z], // 2 base C
    [-x, 0, z], // 3 base D
    [0, height, 0], // 4 apex
  ]

  return buildFaceted(vertices, [
    [0, 1, 2], // bottom
    [0, 2, 3], // bottom
    [4, 1, 0], // side -Z
    [4, 2, 1], // side +X
    [4, 3, 2], // side +Z
    [4, 0, 3], // side -X
  ])
}

/**
 * Wedge: rectangular base (width × depth) on the ground, triangular
 * cross-section rising from the +X edge to full height at the -X edge.
 */
export function buildSlopeGeometry(
  width: number,
  height: number,
  depth: number,
): THREE.BufferGeometry {
  const profile = new THREE.Shape()
  profile.moveTo(-width / 2, 0)
  profile.lineTo(width / 2, 0)
  profile.lineTo(-width / 2, height)
  profile.closePath()
  const extruded = new THREE.ExtrudeGeometry(profile, {
    depth,
    bevelEnabled: false,
  })
  // ExtrudeGeometry grows along +Z from 0; centre it on the Z axis.
  extruded.translate(0, 0, -depth / 2)
  return extruded
}

/**
 * One builder per shape. `Record<ShapeType, …>` makes the compiler require a
 * builder whenever a shape type is added.
 */
const SHAPE_BUILDERS: Record<
  ShapeType,
  (dimensions: ModelDimensions) => THREE.BufferGeometry
> = {
  cube: ({ width, height, depth }) => buildCubeGeometry(width, height, depth),
  slope: ({ width, height, depth }) => buildSlopeGeometry(width, height, depth),
  'internal-slope': ({ width, height, depth }) =>
    buildInternalSlopeGeometry(width, height, depth),
  'corner-slope': ({ width, height, depth }) =>
    buildCornerSlopeGeometry(width, height, depth),
  pyramid: ({ width, height, depth }) =>
    buildPyramidGeometry(width, height, depth),
  bridge: ({ width, height, depth, heightDifference }) =>
    buildBridgeGeometry(width, height, depth, heightDifference),
  'bridge-side': ({ width, height, depth, heightDifference }) =>
    buildBridgeSideGeometry(width, height, depth, heightDifference),
  'bridge-side-inverse': ({ width, height, depth, heightDifference }) =>
    buildBridgeSideInverseGeometry(width, height, depth, heightDifference),
}

/** Geometry of the generated model, oriented as it appears in the viewport. */
export function buildModelGeometry(params: ModelParams): THREE.BufferGeometry {
  const geometry = SHAPE_BUILDERS[params.shape](params)
  return mirrorGeometry(geometry, {
    x: params.mirrorX,
    y: params.mirrorY,
    z: params.mirrorZ,
  })
}
