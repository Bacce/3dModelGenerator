import type { ExportedFile } from './index'

/** Triggers a browser download for an already-encoded file. */
export function downloadFile({ blob, filename }: ExportedFile): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.append(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
