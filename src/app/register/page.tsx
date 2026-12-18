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
    "w-full bg-black/60 border border-stone-700/80 rounded-xl py-3 px-4 text-white placeholder-stone-500 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/30 hover:border-stone-500 transition-all";
  const labelClassName = "text-sm font-semibold tracking-wide text-stone-200 mb-2";

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 sm:px-6 relative overflow-hidden flex items-center justify-center bg-black">
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('/register-now.jpg')] bg-cover bg-center bg-no-repeat bg-fixed blur-[3px] scale-105"></div>

      {/* Dark Vignette & Warm Atmospheric Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-stone-950/65 to-orange-950/60 pointer-events-none"></div>

      {/* Background Decorative Glows matching Doom Emerald & Volcanic Orange */}
      <div className="absolute top-16 left-8 w-[380px] h-[380px] bg-emerald-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-8 right-8 w-[460px] h-[460px] bg-orange-600/25 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-3xl w-full relative z-10">
        <Link
          href="/"
          className="inline-flex items-center text-amber-400 hover:text-amber-300 font-medium mb-6 px-3 py-1.5 rounded-full bg-black/50 border border-amber-500/25 backdrop-blur-md transition-all hover:border-amber-400/50"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="bg-neutral-950/80 backdrop-blur-xl border border-amber-500/25 rounded-2xl p-6 sm:p-8 md:p-12 relative overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.85),0_0_40px_rgba(245,158,11,0.12)] ring-1 ring-white/5">
          {/* Top Accent Bar: Doom Emerald -> Gold -> Volcanic Orange */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-amber-400 to-orange-600"></div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-widest mb-4">
            Campus Ambassador Program
          </div>

          <h1 className="text-4xl md:text-5xl font-black text-white mb-3 tracking-tight drop-shadow-[0_2px_16px_rgba(0,0,0,0.8)]">
            Join the{" "}
            <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-red-500 bg-clip-text text-transparent">
              Elite
            </span>
          </h1>
          <p className="text-stone-300/85 mb-8 md:mb-10 text-base md:text-lg">
            Register as a Campus Ambassador and lead the entrepreneurial movement in your college.
          </p>

          {success && (
            <div className="bg-emerald-950/75 border border-emerald-500/50 text-emerald-100 p-4 rounded-xl mb-8 text-center animate-pulse">
              🎉 Registration successful! Welcome to the team. We will contact you soon!
            </div>
          )}

          {error && (
            <div className="bg-red-950/75 border border-red-500/50 text-red-200 p-4 rounded-xl mb-8 text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="flex flex-col">
                <label htmlFor="name" className={labelClassName}>
                  Full Name <span className="text-orange-400">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={inputClassName}
                  placeholder="Tony Stark"
                />
              </div>

              {/* College */}
              <div className="flex flex-col">
                <label htmlFor="college" className={labelClassName}>
                  College / University <span className="text-orange-400">*</span>
                </label>
                <input
                  type="text"
                  id="college"
                  name="college"
                  value={formData.college}
                  onChange={handleChange}
                  required
                  className={inputClassName}
                  placeholder="IIT Kharagpur"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Contact Number */}
              <div className="flex flex-col">
                <label htmlFor="contactNumber" className={labelClassName}>
                  Contact Number <span className="text-orange-400">*</span>
                </label>
                <input
                  type="tel"
                  id="contactNumber"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  required
                  className={inputClassName}
                  placeholder="+91 9876543210"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col">
                <label htmlFor="email" className={labelClassName}>
                  Email Address <span className="text-orange-400">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={inputClassName}
                  placeholder="tony@starkindustries.com"
                />
              </div>
            </div>

            {/* Expected Participants */}
            <div className="flex flex-col">
              <label htmlFor="expectedParticipants" className={labelClassName}>
                Expected number of participants from your campus?{" "}
                <span className="text-orange-400">*</span>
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
                placeholder="e.g. 50"
              />
            </div>

            {/* Motivation */}
            <div className="flex flex-col">
              <label htmlFor="motivation" className={labelClassName}>
                What motivates you to become a Campus Ambassador?{" "}
                <span className="text-orange-400">*</span>
              </label>
              <textarea
                id="motivation"
                name="motivation"
                value={formData.motivation}
                onChange={handleChange}
                required
                rows={3}
                className={`${inputClassName} resize-none`}
                placeholder="Share your drive and vision..."
              ></textarea>
            </div>

            {/* Queries */}
            <div className="flex flex-col">
              <label htmlFor="queries" className={labelClassName}>
                Any queries for us?{" "}
                <span className="text-stone-400 font-normal">(Optional)</span>
              </label>
              <textarea
                id="queries"
                name="queries"
                value={formData.queries}
                onChange={handleChange}
                rows={2}
                className={`${inputClassName} resize-none`}
                placeholder="Have any questions?"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 mt-4 rounded-xl font-bold text-lg tracking-wide text-white transition-all duration-300 flex items-center justify-center gap-2 ${
                loading
                  ? "bg-orange-800/70 cursor-not-allowed opacity-70"
                  : "bg-gradient-to-r from-amber-500 via-orange-500 to-red-600 shadow-[0_0_25px_rgba(249,115,22,0.4)] hover:scale-[1.01] hover:shadow-[0_0_35px_rgba(245,158,11,0.65)] hover:brightness-110 active:scale-[0.99] cursor-pointer"
              }`}
            >
              {loading ? (
                "Submitting..."
              ) : (
                <>
                  Submit Application <Send className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
