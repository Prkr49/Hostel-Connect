import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircleIcon,
  EnvelopeIcon,
  ExclamationCircleIcon,
} from "@heroicons/react/24/outline";
import api from "../services/api";
import AuthLayout from "../components/auth/AuthLayout";
import AuthCard from "../components/auth/AuthCard";
import AuthInput from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);
      await api.post("/auth/forgot-password", { email });
      setSubmitted(true);
    } catch (err) {
      if (err.response?.status === 404) {
        setError("Password reset isn't available online yet. Please contact your hostel administrator to reset your password.");
      } else {
        setError(err.response?.data?.message || "Unable to process your request. Please try again or contact your administrator.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <AuthCard
        title="Reset your password"
        subtitle="Enter your email and we'll help you get back into your account."
      >
        {submitted ? (
          <div className="auth-form">
            <div className="auth-alert auth-alert-success" role="status">
              <CheckCircleIcon className="w-5 h-5" />
              <span>
                If an account exists for <strong>{email}</strong>, password reset instructions have been sent.
              </span>
            </div>
            <p className="auth-success-note">
              Didn&apos;t receive anything? Check your spam folder or contact your hostel administrator.
            </p>
            <Link to="/login" className="auth-secondary-btn">
              Back to sign in
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="auth-form">
            {error && (
              <div className="auth-alert auth-alert-error" role="alert">
                <ExclamationCircleIcon className="w-5 h-5" />
                <span>{error}</span>
              </div>
            )}

            <AuthInput
              label="Email"
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
              disabled={loading}
              icon={<EnvelopeIcon className="w-[18px] h-[18px]" />}
            />

            <AuthButton text="Send reset instructions" loading={loading} />
          </form>
        )}

        {!submitted && (
          <p className="auth-footer">
            Remembered your password?{" "}
            <Link to="/login" className="auth-link">
              Sign in
            </Link>
          </p>
        )}
      </AuthCard>
    </AuthLayout>
  );
}
