import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

function GoogleSignInButton({
  text = "continue_with",
  onError,
  disabled = false,
}) {
  const navigate = useNavigate();
  const buttonContainerRef = useRef(null);
  const [gisReady, setGisReady] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return;

    let cancelled = false;
    let pollTimer;

    const initGoogleButton = () => {
      if (cancelled || !window.google?.accounts?.id || !buttonContainerRef.current) {
        return false;
      }

      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: async (response) => {
          if (!response?.credential) {
            onError?.("Google sign-in did not return a credential.");
            return;
          }

          try {
            setSubmitting(true);
            onError?.("");
            const res = await api.post("/auth/google", {
              credential: response.credential,
            });
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("role", res.data.role);
            navigate(res.data.role === "admin" ? "/admin" : "/student");
          } catch (err) {
            onError?.(
              err.response?.data?.message || "Google sign-in failed. Please try again."
            );
          } finally {
            setSubmitting(false);
          }
        },
      });

      buttonContainerRef.current.innerHTML = "";
      window.google.accounts.id.renderButton(buttonContainerRef.current, {
        theme: "outline",
        size: "large",
        shape: "rectangular",
        width: buttonContainerRef.current.offsetWidth || 380,
        text,
      });

      setGisReady(true);
      return true;
    };

    if (!initGoogleButton()) {
      pollTimer = setInterval(() => {
        if (initGoogleButton()) {
          clearInterval(pollTimer);
        }
      }, 250);
    }

    return () => {
      cancelled = true;
      if (pollTimer) clearInterval(pollTimer);
    };
  }, [navigate, onError, text]);

  const handleFallbackClick = () => {
    if (!GOOGLE_CLIENT_ID) {
      onError?.("Google Sign-In is not configured yet (missing VITE_GOOGLE_CLIENT_ID).");
    } else {
      onError?.("Google Sign-In is still loading. Please try again in a moment.");
    }
  };

  return (
    <div className="auth-google-section">
      <div className="auth-divider">
        <span>or</span>
      </div>

      {GOOGLE_CLIENT_ID && (
        <div
          ref={buttonContainerRef}
          className={`auth-google-wrap ${gisReady ? "is-ready" : "is-hidden"} ${
            disabled || submitting ? "is-disabled" : ""
          }`}
        />
      )}

      {(!GOOGLE_CLIENT_ID || !gisReady) && (
        <button
          type="button"
          onClick={handleFallbackClick}
          disabled={disabled || submitting}
          className="auth-google-btn"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.09.73-2.49 1.16-4.22 1.16-3.23 0-5.97-2.18-6.95-5.11H1.04v3.14C3.05 21.17 7.21 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.05 14.04A7.18 7.18 0 0 1 4.67 12c0-.71.13-1.4.38-2.04V6.82H1.04A11.97 11.97 0 0 0 0 12c0 1.94.46 3.77 1.04 5.18l4.01-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.07 1.19 15.3 0 12 0 7.21 0 3.05 2.83 1.04 6.82l4.01 3.14c.98-2.93 3.72-5.21 6.95-5.21Z"
            />
          </svg>
          <span>{submitting ? "Signing in with Google..." : "Continue with Google"}</span>
        </button>
      )}
    </div>
  );
}

export default GoogleSignInButton;
