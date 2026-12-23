import { useState } from "react";
import {
  EyeIcon,
  EyeSlashIcon,
  LockClosedIcon,
} from "@heroicons/react/24/outline";

function PasswordInput({
  value,
  onChange,
  placeholder = "Enter your password",
  name = "password",
  label = "Password",
  labelRight,
  required = false,
  autoComplete = "current-password",
  disabled = false,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const id = name || "password";

  return (
    <div className="auth-field">
      {(label || labelRight) && (
        <div className="auth-label-row">
          {label && (
            <label htmlFor={id} className="auth-label">
              {label}
            </label>
          )}
          {labelRight}
        </div>
      )}
      <div className="auth-input-group">
        <span className="auth-input-icon">
          <LockClosedIcon className="w-[18px] h-[18px]" />
        </span>
        <input
          id={id}
          type={showPassword ? "text" : "password"}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          disabled={disabled}
          className="auth-input auth-input-password"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="auth-toggle-password"
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? (
            <EyeSlashIcon className="w-[18px] h-[18px]" />
          ) : (
            <EyeIcon className="w-[18px] h-[18px]" />
          )}
        </button>
      </div>
    </div>
  );
}

export default PasswordInput;