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
  disabled = false,
}) {
  const id = name || label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="auth-field">
      <label htmlFor={id} className="auth-label">
        {label}
      </label>
      <div className="auth-input-group">
        {icon && <span className="auth-input-icon">{icon}</span>}
        <input
          id={id}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          disabled={disabled}
          className="auth-input"
        />
      </div>
    </div>
  );
}

export default AuthInput;