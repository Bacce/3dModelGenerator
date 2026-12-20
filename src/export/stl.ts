import { STLExporter } from 'three/examples/jsm/exporters/STLExporter.js'
import type { ExportFormat } from './types'

const exporter = new STLExporter()

/** Binary STL: compact, no color or units (STL has neither). */
export const STL_FORMAT: ExportFormat = {
  id: 'stl',
  label: 'STL',
  extension: 'stl',
  mimeType: 'model/stl',
  serialize(object) {
    const data = exporter.parse(object, { binary: true })
    return new Blob([data.buffer], { type: 'model/stl' })
  },
}
