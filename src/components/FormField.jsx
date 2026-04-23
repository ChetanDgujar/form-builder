function FormField({ field, register, error }) {
  const commonProps = {
    ...register(field.name),
    id: field.name,
    placeholder: field.placeholder,
    className: 'field-shell',
  };

  return (
    <div className="space-y-2">
      <label htmlFor={field.name} className="text-sm font-medium text-slate-100">
        {field.label}
        {field.required && <span className="ml-1 text-rose-300">*</span>}
      </label>

      {field.type === 'textarea' && <textarea rows={4} {...commonProps} />}

      {field.type === 'select' && (
        <select {...register(field.name)} id={field.name} className="field-shell">
          {field.options.map((option) => (
            <option key={option.value || option.label} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}

      {field.type === 'radio' && (
        <div className="grid gap-3 sm:grid-cols-2">
          {field.options.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/15 bg-slate-950/20 px-4 py-3 text-sm text-slate-100 transition hover:bg-white/10"
            >
              <input
                type="radio"
                value={option.value}
                {...register(field.name)}
                className="h-4 w-4 border-white/30 bg-transparent text-lagoon focus:ring-lagoon/40"
              />
              {option.label}
            </label>
          ))}
        </div>
      )}

      {!['textarea', 'select', 'radio'].includes(field.type) && (
        <input type={field.type} {...commonProps} />
      )}

      {error && <p className="text-sm text-rose-200">{error.message}</p>}
    </div>
  );
}

export default FormField;
