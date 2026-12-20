import { FACE_COLOR_DEFINITIONS, PARAMETERS } from '../../model/parameters'
import type { ModelParamsController } from '../../model/useModelParams'
import { ColorField } from '../controls/ColorField'
import { NumberField } from '../controls/NumberField'
import { ShapeSelector } from '../controls/ShapeSelector'
import { ToggleField } from '../controls/ToggleField'
import { ExportButton } from '../Export/ExportButton'
import './ControlPanel.css'

interface ControlPanelProps {
  params: ModelParamsController
}

export function ControlPanel({ params }: ControlPanelProps) {
  const { draft, setParam, setFaceColor, generate } = params

  return (
    <form
      className="control-panel"
      onSubmit={(event) => {
        event.preventDefault()
        generate()
      }}
    >
      <h1 className="control-panel__title">Model</h1>

      <fieldset className="control-panel__group">
        <legend className="control-panel__legend">Shape</legend>
        <ShapeSelector
          value={draft.shape}
          onChange={(shape) => setParam('shape', shape)}
        />
      </fieldset>

      <fieldset className="control-panel__group">
        <legend className="control-panel__legend">Dimensions</legend>
        <div className="control-panel__dimensions">
          {PARAMETERS.filter(
            (parameter) =>
              !parameter.shapes || parameter.shapes.includes(draft.shape),
          ).map((parameter) => (
            <NumberField
              key={parameter.key}
              axis={parameter.axis}
              label={parameter.label}
              value={draft[parameter.key]}
              min={parameter.min}
              max={parameter.max}
              step={parameter.step}
              onChange={(value) => setParam(parameter.key, value)}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="control-panel__group">
        <legend className="control-panel__legend">Orientation</legend>
        <ToggleField
          label="Mirror X"
          checked={draft.mirrorX}
          onChange={(mirrorX) => setParam('mirrorX', mirrorX)}
        />
        <ToggleField
          label="Mirror Y"
          checked={draft.mirrorY}
          onChange={(mirrorY) => setParam('mirrorY', mirrorY)}
        />
        <ToggleField
          label="Mirror Z"
          checked={draft.mirrorZ}
          onChange={(mirrorZ) => setParam('mirrorZ', mirrorZ)}
        />
      </fieldset>

      <fieldset className="control-panel__group">
        <legend className="control-panel__legend">Face colors</legend>
        <div className="control-panel__colors">
          {FACE_COLOR_DEFINITIONS.map((definition) => (
            <ColorField
              key={definition.key}
              label={definition.label}
              value={draft.faceColors[definition.key]}
              onChange={(color) => setFaceColor(definition.key, color)}
            />
          ))}
        </div>
      </fieldset>

      <div className="control-panel__actions">
        <button className="control-panel__generate" type="submit">
          Generate
        </button>
        <ExportButton params={params.applied} />
      </div>
    </form>
  )
}
