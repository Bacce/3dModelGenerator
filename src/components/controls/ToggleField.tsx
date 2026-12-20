import './ToggleField.css'

interface ToggleFieldProps {
  /** Visible caption and accessible name. */
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export function ToggleField({ label, checked, onChange }: ToggleFieldProps) {
  return (
    <label className="toggle-field">
      <span className="toggle-field__label">{label}</span>
      <input
        className="toggle-field__input"
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.currentTarget.checked)}
      />
      <span className="toggle-field__track" aria-hidden="true" />
    </label>
  )
}
