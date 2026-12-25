import {
  BoltIcon,
  DocumentTextIcon,
  InboxIcon,
} from "@heroicons/react/24/outline";
import campusBg from "../../assets/dorm-portal-bg.jpg";
import "../../styles/Auth.css";

const highlights = [
  { icon: DocumentTextIcon, label: "Raise Complaints" },
  { icon: InboxIcon, label: "Stay Updated" },
  { icon: BoltIcon, label: "Faster Resolutions" },
];

const AuthLayout = ({ children }) => {
  return (
    <div className="auth-wrapper">
      <aside
        className="auth-left"
        style={{ backgroundImage: `url(${campusBg})` }}
      >
        <div className="auth-left-overlay" aria-hidden="true" />

        <div className="auth-left-content">
          <h2 className="auth-brand-title">
            Hostel<span>Connect</span>
          </h2>

          <p className="auth-tagline">A Better Hostel. A Brighter You.</p>

          <ul className="auth-highlights">
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="auth-highlight-item">
                <Icon className="w-5 h-5" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <main className="auth-right">{children}</main>
    </div>
  );
};

export default AuthLayout;
