function AuthInput({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder = "",
  icon,
  required = false,
  autoComplete,
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-slate-700">
        {label}
      </label>

      <div className="relative">
        {icon && (
          <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            {icon}
          </div>
        )}

        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          className={`
            w-full
            rounded-lg
            border
            border-slate-300
            ${icon ? "pl-10" : "pl-3"}
            pr-3
            py-2.5
            bg-white
            text-sm
            text-slate-900
            placeholder:text-slate-400
            outline-none
            transition-colors
            duration-150
            hover:border-slate-400
            focus:border-blue-600
            focus:ring-4
            focus:ring-blue-600/10
          `}
        />
      </div>
    </div>
  );
}

export default AuthInput;