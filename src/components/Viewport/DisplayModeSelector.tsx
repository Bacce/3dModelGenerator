import type { DisplayMode } from '../scene/displayMode'
import './DisplayModeSelector.css'

const DISPLAY_MODES: readonly { mode: DisplayMode; label: string }[] = [
  { mode: 'wireframe', label: 'Wireframe' },
  { mode: 'flat', label: 'Flat' },
  { mode: 'textured', label: 'Textured' },
]

interface DisplayModeSelectorProps {
  value: DisplayMode
  onChange: (mode: DisplayMode) => void
}

export function DisplayModeSelector({
  value,
  onChange,
}: DisplayModeSelectorProps) {
  return (
    <div className="display-mode-selector" role="group" aria-label="Display mode">
      {DISPLAY_MODES.map(({ mode, label }) => (
        <button
          key={mode}
          type="button"
          className="display-mode-selector__option"
          aria-pressed={mode === value}
          onClick={() => onChange(mode)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
