
const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-[420px]">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600 text-white mb-4 shadow-sm">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 10.5 12 3l9 7.5" />
              <path d="M5.5 9.8V21h13V9.8" />
              <path d="M9 21v-6h6v6" />
            </svg>
          </div>
          <p className="text-sm font-semibold tracking-tight text-slate-900">HostelConnect</p>
        </div>

        <div className="bg-white border border-slate-200/80 shadow-sm rounded-2xl p-6 sm:p-7">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h1>
            {subtitle && (
              <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">{subtitle}</p>
            )}
          </div>
          {children}
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} HostelConnect
        </p>
      </div>
    </div>
  );
};

export default AuthLayout;