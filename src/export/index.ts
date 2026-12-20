import * as THREE from 'three'
import { buildModelGeometry } from '../model/geometry'
import type { ModelParams } from '../model/types'
import { STL_FORMAT } from './stl'
import type { ExportFormat } from './types'

/** Every format the app can export. Adding one here adds it to the UI. */
export const EXPORT_FORMATS: readonly ExportFormat[] = [STL_FORMAT]

export interface ExportedFile {
  blob: Blob
  filename: string
}

export function exportModel(
  params: ModelParams,
  format: ExportFormat,
): ExportedFile {
  const geometry = buildModelGeometry(params)
  const material = new THREE.MeshBasicMaterial()
  const object = new THREE.Mesh(geometry, material)

  try {
    return {
      blob: format.serialize(object),
      filename: `${params.shape}-${params.width}x${params.height}x${params.depth}.${format.extension}`,
    }
  } finally {
    geometry.dispose()
    material.dispose()
  }
}
