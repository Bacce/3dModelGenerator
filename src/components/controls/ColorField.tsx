import './ColorField.css'

interface ColorFieldProps {
  /** Accessible name and visible caption, e.g. "Top". */
  label: string
  value: string
  onChange: (value: string) => void
}

export function ColorField({ label, value, onChange }: ColorFieldProps) {
  return (
    <label className="color-field">
      <input
        className="color-field__input"
        type="color"
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
      />
      <span className="color-field__label">{label}</span>
      <span className="color-field__value">{value.toUpperCase()}</span>
    </label>
  )
}
