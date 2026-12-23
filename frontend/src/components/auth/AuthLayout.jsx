import {
  BoltIcon,
  BuildingOffice2Icon,
  ChatBubbleLeftRightIcon,
  MegaphoneIcon,
} from "@heroicons/react/24/outline";
import heroImage from "../../assets/hero.png";
import "../../styles/Auth.css";

const features = [
  {
    icon: BuildingOffice2Icon,
    tone: "icon-indigo",
    title: "Rooms & Residents",
    description: "Keep occupancy, allocations, and student records organized in one place.",
  },
  {
    icon: ChatBubbleLeftRightIcon,
    tone: "icon-violet",
    title: "Smart Complaint Tracking",
    description: "Log, classify, and resolve resident issues with AI-assisted prioritization.",
  },
  {
    icon: MegaphoneIcon,
    tone: "icon-cyan",
    title: "Instant Hostel Notices",
    description: "Share announcements with students and staff the moment they matter.",
  },
];

const AuthLayout = ({ children }) => {
  return (
    <div className="auth-wrapper">
      <aside className="auth-left">
        <div className="auth-grid-pattern" aria-hidden="true" />
        <div className="auth-left-content">
          <div className="auth-logo">
            <span className="auth-logo-mark" aria-hidden="true">
              <BuildingOffice2Icon className="w-5 h-5" />
            </span>
            <span>HostelConnect</span>
          </div>

          <div className="auth-badge">
            <BoltIcon className="w-4 h-4" />
            Smart Hostel Management Platform
          </div>

          <h2 className="auth-heading">Run your hostel with clarity and ease</h2>

          <p className="auth-subtitle">
            One modern workspace for residents, rooms, complaints, and notices —
            built to make everyday hostel management effortless.
          </p>

          <div className="auth-features">
            {features.map(({ icon: Icon, tone, title, description }) => (
              <div className="auth-feature-card" key={title}>
                <span className={`auth-feature-icon ${tone}`}>
                  <Icon className="w-5 h-5" />
                </span>
                <div>
                  <strong>{title}</strong>
                  <span>{description}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="auth-image-card">
            <img src={heroImage} alt="HostelConnect workspace illustration" />
            <div className="auth-image-copy">
              <strong>A better resident experience</strong>
              <p>From move-in to daily updates, everything your hostel team needs stays connected.</p>
            </div>
          </div>

          <div className="auth-metrics">
            <div className="auth-metric">
              <strong>All-in-one</strong>
              <span>Hostel operations</span>
            </div>
            <div className="auth-metric-divider" />
            <div className="auth-metric">
              <strong>AI-assisted</strong>
              <span>Complaint insights</span>
            </div>
            <div className="auth-metric-divider" />
            <div className="auth-metric">
              <strong>Role-based</strong>
              <span>Student &amp; admin</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="auth-right">{children}</main>
    </div>
  );
};

export default AuthLayout;