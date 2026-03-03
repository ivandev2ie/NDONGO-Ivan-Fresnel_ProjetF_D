interface TextareaProps {
  label?: string
  name: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  placeholder?: string
  error?: string
  required?: boolean
  rows?: number
}

export default function Textarea({
  label,
  name,
  value,
  onChange,
  placeholder,
  error,
  required = false,
  rows = 4
}: TextareaProps) {
  return (
    <div className="form-control w-full">
      {label && (
        <label className="label">
          <span className="label-text">{label}{required && ' *'}</span>
        </label>
      )}
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`textarea textarea-bordered w-full ${error ? 'textarea-error' : ''}`}
        required={required}
        rows={rows}
      />
      {error && (
        <label className="label">
          <span className="label-text-alt text-error">{error}</span>
        </label>
      )}
    </div>
  )
}