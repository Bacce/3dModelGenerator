import './NumberField.css'
interface NumberFieldProps {
  /** Short caption shown above the input, e.g. the axis. */
  axis: string
  /** Accessible name for the input, e.g. "Width (X)". */
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (value: number) => void
}

export function NumberField({
  axis,
  label,
  value,
  min,
  max,
  step,
  onChange,
}: NumberFieldProps) {
  return (
    <label className="number-field">
      <span className="number-field__label">{axis}</span>
      <input
        className="number-field__input"
        type="number"
        aria-label={label}
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(event) => {
          const next = event.currentTarget.valueAsNumber
          if (Number.isFinite(next)) onChange(next)
        }}
      />
    </label>
  )
}
