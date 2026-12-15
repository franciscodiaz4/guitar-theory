/** A row of buttons where exactly one is selected. */
export function Choice<T extends string | number>({ label, options, value, onChange }: {
  label: string
  options: readonly (readonly [T, string])[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <div className="choice" role="group" aria-label={label}>
      {options.map(([v, name]) => (
        <button key={v} aria-pressed={v === value} onClick={() => onChange(v)}>{name}</button>
      ))}
    </div>
  )
}
