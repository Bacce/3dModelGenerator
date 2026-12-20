import { SHAPES } from '../../model/parameters'
import type { ShapeType } from '../../model/types'
import './ShapeSelector.css'

interface ShapeSelectorProps {
  value: ShapeType
  onChange: (shape: ShapeType) => void
}

export function ShapeSelector({ value, onChange }: ShapeSelectorProps) {
  return (
    <div className="shape-selector" role="group" aria-label="Shape">
      {SHAPES.map((shape) => {
        const active = shape.type === value
        return (
          <button
            key={shape.type}
            type="button"
            className="shape-selector__option"
            aria-pressed={active}
            onClick={() => onChange(shape.type)}
          >
            {shape.label}
          </button>
        )
      })}
    </div>
  )
}
