function AuthCard({ title, subtitle, children }) {
  return (
    <div className="auth-card">
      <div className="auth-card-accent" aria-hidden="true" />
      <div className="auth-card-header">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

export default AuthCard;