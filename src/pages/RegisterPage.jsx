
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@cloudflare/kumo";
import {
  SquaresFour,
  User,
  EnvelopeSimple,
  LockKey,
  ArrowRight,
  CheckCircle,
  XCircle,
  Eye,
  EyeSlash,
} from "@phosphor-icons/react";

import { useAuth } from "../context/AuthContext.jsx";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register, login } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Password length validation
    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    // Confirm password validation
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match. Please confirm your password.");
      return;
    }

    setLoading(true);

    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password,
      });

      await login({
        email: form.email,
        password: form.password,
      });

      navigate("/", { replace: true });
    } catch (err) {
      setError(
        err.message || "Unable to create account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-kumo-line bg-kumo-base py-3 pl-11 pr-12 text-sm text-kumo-default outline-none transition placeholder:text-kumo-subtle focus:border-kumo-interactive focus:ring-2 focus:ring-kumo-interactive/20";

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-kumo-fill px-4 py-10">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 -top-32 w-[250px] h-[250px] md:h-96 md:w-96 rounded-full border border-kumo-line opacity-60" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 w-[250px] h-[250px] md:h-[450px] md:w-[450px] rounded-full border border-kumo-line opacity-60" />

      <div className="relative z-10 w-full max-w-md">

        {/* Brand */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-kumo-line bg-kumo-base shadow-sm">
            <SquaresFour
              size={34}
              weight="duotone"
              className="text-kumo-default"
            />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-kumo-default">
            Taskflow
          </h1>

          <p className="mt-2 text-sm text-kumo-subtle">
            Organize your work. Stay productive.
          </p>
        </div>

        {/* Register Card */}
        <div className="overflow-hidden rounded-2xl border border-kumo-line bg-kumo-base shadow-xl">

          {/* Card heading */}
          <div className="border-b border-kumo-line bg-kumo-fill px-7 py-6 sm:px-9">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-kumo-subtle">
                Create Workspace Account
              </span>
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-kumo-default">
              Create your account
            </h2>

            <p className="mt-2 text-sm text-kumo-subtle">
              Get started and organize your work with Taskflow.
            </p>
          </div>

          {/* Form */}
          <div className="p-7 sm:p-9">

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-3 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700"
              >
                <XCircle size={19} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Full Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-kumo-default"
                >
                  Full name
                </label>

                <div className="relative">
                  <User
                    size={19}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-kumo-subtle"
                  />

                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    minLength={2}
                    maxLength={100}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-kumo-default"
                >
                  Email address
                </label>

                <div className="relative">
                  <EnvelopeSimple
                    size={19}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-kumo-subtle"
                  />

                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    maxLength={255}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-kumo-default"
                >
                  Password
                </label>

                <div className="relative">
                  <LockKey
                    size={19}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-kumo-subtle"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create a password"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength={8}
                    maxLength={72}
                    required
                    className={inputClass}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-kumo-subtle transition hover:text-kumo-default"
                  >
                    {showPassword ? (
                      <EyeSlash size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>

                <p className="mt-2 text-xs text-kumo-subtle">
                  Password must contain at least 8 characters.
                </p>
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-semibold text-kumo-default"
                >
                  Confirm password
                </label>

                <div className="relative">
                  <LockKey
                    size={19}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-kumo-subtle"
                  />

                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Re-enter your password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    maxLength={72}
                    required
                    className={inputClass}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword((prev) => !prev)
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-kumo-subtle transition hover:text-kumo-default"
                  >
                    {showConfirmPassword ? (
                      <EyeSlash size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>

                {form.confirmPassword &&
                  form.password === form.confirmPassword && (
                    <p className="mt-2 flex items-center gap-1 text-xs text-green-600">
                      <CheckCircle size={14} />
                      Passwords match
                    </p>
                  )}
              </div>

              {/* Submit */}
              <Button
                type="submit"
                block
                disabled={loading}
              >
                <span className="inline-flex items-center justify-center gap-2 rounded-lg border border-kumo-line px-5 py-2 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-95">
                  {loading ? "Creating account..." : "Create account"}
                  {!loading && <ArrowRight size={18} />}
                </span>
              </Button>
            </form>

            {/* Login Link */}
            <div className="mt-7 border-t border-kumo-line pt-6 text-center">
              <p className="text-sm text-kumo-subtle">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-kumo-default underline underline-offset-4 transition hover:opacity-70"
                >
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-7 flex items-center justify-center gap-2 text-xs text-kumo-subtle">
          <CheckCircle size={15} />
          <span>
            © {new Date().getFullYear()} Taskflow. All rights reserved.
          </span>
        </div>
      </div>
    </div>
  );
}
