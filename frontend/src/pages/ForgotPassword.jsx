import { useState } from "react";
import { Link } from "react-router-dom";
import { EnvelopeIcon } from "@heroicons/react/24/outline";
import api from "../services/api";
import AuthLayout from "../components/auth/AuthLayout";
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
      // If the endpoint isn't available, show a helpful fallback message.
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
    <AuthLayout
      title="Reset your password"
      subtitle="Enter your email and we'll help you get back into your account."
    >
      {submitted ? (
        <div className="space-y-5">
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-3 text-sm text-emerald-800">
            If an account exists for <span className="font-medium">{email}</span>, password reset instructions have been sent.
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Didn&apos;t receive anything? Check your spam folder or contact your hostel administrator.
          </p>
          <Link
            to="/login"
            className="inline-flex w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Back to sign in
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700" role="alert">
              {error}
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
            icon={<EnvelopeIcon className="w-[18px] h-[18px]" />}
          />

          <div className="pt-2">
            <AuthButton text="Send reset instructions" loading={loading} />
          </div>
        </form>
      )}

      {!submitted && (
        <p className="mt-6 text-center text-sm text-slate-600">
          Remembered your password?{" "}
          <Link
            to="/login"
            className="font-medium text-blue-600 hover:text-blue-700 hover:underline underline-offset-4"
          >
            Sign in
          </Link>
        </p>
      )}
    </AuthLayout>
  );
}
