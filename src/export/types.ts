import type * as THREE from 'three'

/**
 * One exportable file format. Add a new format by implementing this interface
 * and appending it to `EXPORT_FORMATS`; the export UI picks it up.
 */
export interface ExportFormat {
  /** Stable identifier, used by the format selector. */
  id: string
  /** Human-readable name, e.g. "STL". */
  label: string
  /** File extension without the leading dot. */
  extension: string
  mimeType: string
  /** Encodes the object; the caller owns and disposes it. */
  serialize: (object: THREE.Object3D) => Blob
}
