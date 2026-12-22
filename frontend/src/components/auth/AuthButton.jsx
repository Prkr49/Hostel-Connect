
const AuthButton = ({
  text,
  loading = false,
  type = "submit",
}) => {
  return (
    <button
      type={type}
      disabled={loading}
      className="
        w-full
        inline-flex
        items-center
        justify-center
        gap-2
        bg-blue-600
        hover:bg-blue-700
        active:bg-blue-800
        text-white
        py-2.5
        px-4
        rounded-lg
        text-sm
        font-medium
        transition-colors
        duration-150
        shadow-sm
        focus-visible:outline-none
        focus-visible:ring-4
        focus-visible:ring-blue-600/20
        disabled:opacity-60
        disabled:cursor-not-allowed
      "
    >
      {loading && (
        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
        </svg>
      )}
      {loading ? "Please wait..." : text}
    </button>
  );
};

export default AuthButton;