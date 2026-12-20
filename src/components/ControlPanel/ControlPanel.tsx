import { PARAMETERS } from '../../model/parameters'
import type { ModelParamsController } from '../../model/useModelParams'
import { NumberField } from '../controls/NumberField'
import { ShapeSelector } from '../controls/ShapeSelector'
import './ControlPanel.css'

interface ControlPanelProps {
  params: ModelParamsController
}

export function ControlPanel({ params }: ControlPanelProps) {
  const { draft, setParam, generate } = params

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
        {PARAMETERS.map((parameter) => (
          <NumberField
            key={parameter.key}
            label={parameter.label}
            value={draft[parameter.key]}
            min={parameter.min}
            max={parameter.max}
            step={parameter.step}
            onChange={(value) => setParam(parameter.key, value)}
          />
        ))}
      </fieldset>

      <button className="control-panel__generate" type="submit">
        Generate
      </button>
    </form>
  )
}
