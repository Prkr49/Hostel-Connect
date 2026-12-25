const AuthButton = ({
  text,
  loading = false,
  type = "submit",
  icon,
}) => {
  return (
    <button type={type} disabled={loading} className="auth-submit-btn">
      {loading ? (
        <svg className="w-4 h-4 auth-spinner" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
        </svg>
      ) : (
        icon
      )}
      {loading ? "Please wait..." : text}
    </button>
  );
};

export default AuthButton;
