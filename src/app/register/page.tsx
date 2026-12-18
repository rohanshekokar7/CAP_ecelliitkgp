"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Send } from "lucide-react";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    college: "",
    contactNumber: "",
    email: "",
    motivation: "",
    expectedParticipants: "",
    queries: "",
  });
  
  const router = useRouter();
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setSuccess(true);
      setFormData({
        name: "",
        college: "",
        contactNumber: "",
        email: "",
        motivation: "",
        expectedParticipants: "",
        queries: "",
      });
      
      // Redirect to home page after a short delay
      setTimeout(() => {
        router.push("/");
      }, 2000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  const inputClassName =
    "w-full bg-black/50 border border-amber-200/20 rounded-lg py-2.5 px-3.5 text-sm sm:text-base text-stone-100 placeholder-stone-400/80 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/25 hover:border-amber-200/35 transition-colors";
  const labelClassName =
    "text-xs font-semibold uppercase tracking-wider text-stone-200 mb-1.5";

  return (
    <main className="min-h-screen pt-20 pb-16 px-4 sm:px-6 relative overflow-hidden flex items-center justify-center bg-stone-950">
      {/* Background Image - kept sharp and visible */}
      <div className="absolute inset-0 bg-[url('/register-now.jpg')] bg-cover bg-center bg-no-repeat bg-scroll md:bg-fixed"></div>

      {/* Light Vignette for Contrast without Hiding Artwork */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/25 to-black/55 pointer-events-none"></div>

      <div className="max-w-2xl w-full relative z-10">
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
              Ambassador Registration
            </h1>
            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              Please complete the application form below to represent the entrepreneurial initiative at your institution.
            </p>
          </header>

          {success && (
            <div className="bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 px-4 py-3.5 rounded-lg mb-7 text-sm">
              Your application has been submitted successfully. Our team will review your details and contact you shortly.
            </div>
          )}

          {error && (
            <div className="bg-red-950/70 border border-red-500/40 text-red-200 px-4 py-3.5 rounded-lg mb-7 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400 mb-4">
                Applicant Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Name */}
                <div className="flex flex-col">
                  <label htmlFor="name" className={labelClassName}>
                    Full Name <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={inputClassName}
                    placeholder="Enter your full name"
                  />
                </div>

                {/* College */}
                <div className="flex flex-col">
                  <label htmlFor="college" className={labelClassName}>
                    College / University <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="college"
                    name="college"
                    value={formData.college}
                    onChange={handleChange}
                    required
                    className={inputClassName}
                    placeholder="e.g., IIT Kharagpur"
                  />
                </div>

                {/* Contact Number */}
                <div className="flex flex-col">
                  <label htmlFor="contactNumber" className={labelClassName}>
                    Contact Number <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="tel"
                    id="contactNumber"
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={handleChange}
                    required
                    className={inputClassName}
                    placeholder="+91 98765 43210"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col">
                  <label htmlFor="email" className={labelClassName}>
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
              </div>
            </div>

            <div className="border-t border-white/10 pt-6 space-y-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
                Outreach &amp; Statement of Purpose
              </h2>

              {/* Expected Participants */}
              <div className="flex flex-col">
                <label htmlFor="expectedParticipants" className={labelClassName}>
                  Expected Campus Participants <span className="text-amber-400">*</span>
                </label>
                <input
                  type="number"
                  id="expectedParticipants"
                  name="expectedParticipants"
                  value={formData.expectedParticipants}
                  onChange={handleChange}
                  required
                  min="0"
                  className={inputClassName}
                  placeholder="Estimated number of participants (e.g., 50)"
                />
              </div>

              {/* Motivation */}
              <div className="flex flex-col">
                <label htmlFor="motivation" className={labelClassName}>
                  Statement of Motivation <span className="text-amber-400">*</span>
                </label>
                <textarea
                  id="motivation"
                  name="motivation"
                  value={formData.motivation}
                  onChange={handleChange}
                  required
                  rows={3}
                  className={`${inputClassName} resize-none`}
                  placeholder="Briefly describe your motivation and leadership experience..."
                ></textarea>
              </div>

              {/* Queries */}
              <div className="flex flex-col">
                <label htmlFor="queries" className={labelClassName}>
                  Additional Queries{" "}
                  <span className="text-neutral-500 font-normal normal-case tracking-normal">
                    (Optional)
                  </span>
                </label>
                <textarea
                  id="queries"
                  name="queries"
                  value={formData.queries}
                  onChange={handleChange}
                  rows={2}
                  className={`${inputClassName} resize-none`}
                  placeholder="Any questions or remarks for the team"
                ></textarea>
              </div>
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
                  "Submitting Application..."
                ) : (
                  <>
                    Submit Application <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
