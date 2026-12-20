import { useState } from 'react'
import { EXPORT_FORMATS, exportModel } from '../../export'
import { downloadFile } from '../../export/download'
import type { ModelParams } from '../../model/types'
import './ExportButton.css'

interface ExportButtonProps {
  /** Applied parameters, so the file matches the generated model. */
  params: ModelParams
}

export function ExportButton({ params }: ExportButtonProps) {
  const [formatId, setFormatId] = useState(EXPORT_FORMATS[0].id)
  const format =
    EXPORT_FORMATS.find((candidate) => candidate.id === formatId) ??
    EXPORT_FORMATS[0]

  return (
    <div className="export-button">
      {EXPORT_FORMATS.length > 1 && (
        <select
          className="export-button__format"
          aria-label="Export format"
          value={format.id}
          onChange={(event) => setFormatId(event.currentTarget.value)}
        >
          {EXPORT_FORMATS.map((candidate) => (
            <option key={candidate.id} value={candidate.id}>
              {candidate.label}
            </option>
          ))}
        </select>
      )}
      <button
        type="button"
        className="export-button__action"
        onClick={() => downloadFile(exportModel(params, format))}
      >
        Export .{format.extension}
      </button>
    </div>
  )
}
