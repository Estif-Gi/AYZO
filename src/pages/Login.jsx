import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useAuth } from "../contexts/AuthContext";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:border-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-400/20";
const labelClass = "block text-sm font-semibold text-slate-300";

export default function Login() {
  const navigate = useNavigate();
  const { session, loading } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);

  useEffect(() => {
    if (!loading && session) {
      navigate("/admin/products", { replace: true });
    }
  }, [session, loading, navigate]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [fsloading, setfsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  async function handleSignIn(e) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setfsLoading(true);

    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setfsLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    if (data?.user) {
      navigate("/", { replace: true });
    }
  }

  async function handleSignUp(e) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setfsLoading(true);

    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
    });

    setfsLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    if (data.user && data.session) {
      setSuccess("Account created! Redirecting...");
      setTimeout(() => navigate("/", { replace: true }), 1500);
    } else if (data.user && !data.session) {
      setSuccess("Check your email to confirm your account.");
    }
  }

  function switchMode() {
    setIsSignUp((prev) => !prev);
    setError(null);
    setSuccess(null);
  }

  if (loading) {
    return (
      <div className="container-x py-12 md:py-16">
        <div className="mx-auto max-w-md card p-8 text-center text-slate-400">
          Loading…
        </div>
      </div>
    );
  }

  if (session) {
    return null;
  }

  return (
    <div className="container-x py-12 md:py-16">
      <div className="mx-auto max-w-md">
        <div className="card p-8">
          <h1 className="text-2xl font-black tracking-tight text-white">
            {isSignUp ? "Sign up" : "Log in"}
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            {isSignUp
              ? "Create an account with your email and password."
              : "Sign in with your email and password."}
          </p>

          {error && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
            >
              {error}
            </div>
          )}
          {success && (
            <div
              role="status"
              className="mt-4 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-300"
            >
              {success}
            </div>
          )}

          {isSignUp ? (
            <form onSubmit={handleSignUp} className="mt-6 space-y-4">
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="password" className={labelClass}>
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  className={inputClass}
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full"
              >
                {loading ? "Creating…" : "Sign up"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignIn} className="mt-6 space-y-4">
              <div>
                <label htmlFor="login-email" className={labelClass}>
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="login-password" className={labelClass}>
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className={inputClass}
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full"
              >
                {loading ? "Signing in…" : "Log in"}
              </button>
            </form>
          )}

          <p className="mt-6 text-center text-sm text-slate-400">
            {isSignUp ? (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={switchMode}
                  className="font-semibold text-amber-400 hover:text-amber-300"
                >
                  Sign in
                </button>
              </>
            ) : (
              <>
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  onClick={switchMode}
                  className="font-semibold text-amber-400 hover:text-amber-300"
                >
                  Sign up
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
