"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, LogIn } from "lucide-react";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  
  const router = useRouter();
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simulate login for now
    setTimeout(() => {
      setLoading(false);
      router.push("/");
    }, 1500);
  };

  const inputClassName =
    "w-full bg-black/50 border border-amber-200/20 rounded-lg py-2.5 px-3.5 text-sm sm:text-base text-stone-100 placeholder-stone-400/80 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/25 hover:border-amber-200/35 transition-colors";
  const labelClassName =
    "text-xs font-semibold uppercase tracking-wider text-stone-200";

  return (
    <main className="min-h-screen pt-20 pb-16 px-4 sm:px-6 relative overflow-hidden flex items-center justify-center bg-stone-950">
      {/* Background Image - kept sharp and visible */}
      <div className="absolute inset-0 bg-[url('/register-now.jpg')] bg-cover bg-center bg-no-repeat bg-scroll md:bg-fixed"></div>

      {/* Light Vignette for Contrast without Hiding Artwork */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/25 to-black/55 pointer-events-none"></div>

      <div className="max-w-md w-full relative z-10">
        <Link
          href="/"
          className="inline-flex items-center text-sm font-medium text-stone-100 hover:text-amber-300 mb-5 px-3.5 py-1.5 rounded-lg bg-stone-950/60 backdrop-blur-md border border-amber-200/20 transition-colors shadow-sm"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="bg-stone-950/65 backdrop-blur-md border border-amber-200/20 rounded-xl p-6 sm:p-8 md:p-10 relative overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
          {/* Subtle Top Accent Rule matching Crimson & Golden Sunlight */}
          <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-red-700/85 via-amber-400/90 to-amber-200/75"></div>

          <header className="border-b border-amber-100/15 pb-6 mb-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300 mb-2">
              E-Cell IIT Kharagpur · Campus Ambassador Program
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
              Ambassador Login
            </h1>
            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              Sign in to access your Campus Ambassador dashboard.
            </p>
          </header>

          {error && (
            <div className="bg-red-950/70 border border-red-500/40 text-red-200 px-4 py-3.5 rounded-lg mb-7 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="flex flex-col">
              <label htmlFor="email" className={`${labelClassName} mb-1.5`}>
                Email Address <span className="text-amber-400">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={inputClassName}
                placeholder="name@institution.edu"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col">
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="password" className={labelClassName}>
                  Password <span className="text-amber-400">*</span>
                </label>
                <a
                  href="#"
                  className="text-xs text-amber-300 hover:text-amber-200 transition-colors"
                >
                  Forgot password?
                </a>
              </div>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className={inputClassName}
                placeholder="••••••••"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3.5 px-6 rounded-lg font-semibold text-sm sm:text-base tracking-wide transition-all duration-200 flex items-center justify-center gap-2 ${
                  loading
                    ? "bg-amber-600/50 text-neutral-300 cursor-not-allowed"
                    : "bg-amber-500 hover:bg-amber-400 text-neutral-950 shadow-sm hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] active:scale-[0.99] cursor-pointer"
                }`}
              >
                {loading ? (
                  "Authenticating..."
                ) : (
                  <>
                    Sign In <LogIn className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          <p className="mt-7 pt-5 border-t border-amber-100/10 text-center text-stone-300 text-sm">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="text-amber-300 hover:text-amber-200 font-medium transition-colors"
            >
              Register here
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
