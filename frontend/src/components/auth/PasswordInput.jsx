import { useState } from "react";
import { EyeIcon, EyeSlashIcon, LockClosedIcon } from "@heroicons/react/24/outline";

function PasswordInput({
  value,
  onChange,
  placeholder = "Enter your password",
  name = "password",
  label = "Password",
  required = false,
  autoComplete = "current-password",
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-slate-700">
        {label}
      </label>

      <div className="relative">
        <LockClosedIcon className="w-[18px] h-[18px] absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />

        <input
          type={showPassword ? "text" : "password"}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          className="
            w-full
            rounded-lg
            border
            border-slate-300
            pl-10
            pr-10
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
          "
        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-md transition-colors"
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