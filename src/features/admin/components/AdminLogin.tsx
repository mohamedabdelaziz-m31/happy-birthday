"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

interface AdminLoginProps {
  onLogin: (password: string) => Promise<void>;
}

export function AdminLogin({ onLogin }: AdminLoginProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!password || isSubmitting) return;

    setError(null);
    setIsSubmitting(true);
    try {
      await onLogin(password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Incorrect password. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/90 backdrop-blur-md p-10 rounded-[25px] shadow-[0_20px_50px_rgba(255,120,130,0.2)] border-2 border-white text-center"
    >
      <h1
        className="text-[#FF7882] text-5xl mb-5"
        style={{ fontFamily: "'Dancing Script', cursive" }}
      >
        Admin Login
      </h1>
      <p className="text-[#666] mb-7">Enter the password to manage comments and settings.</p>

      {error && <p className="text-[#ff4d4d] mb-4 text-sm font-medium">{error}</p>}

      <div>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full max-w-[300px] px-5 py-3 border-2 border-[#feecea] focus:border-[#FF7882] rounded-full text-base outline-none text-center mb-5 transition-colors"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-[#FF7882] hover:bg-[#ff4d6d] text-white px-8 py-3 rounded-full text-lg cursor-pointer transition-all hover:-translate-y-0.5 shadow-[0_5px_15px_rgba(255,120,130,0.4)] disabled:opacity-60"
        style={{ fontFamily: "'Sriracha', cursive" }}
      >
        {isSubmitting ? "Logging in..." : "Login"}
      </button>

      <div className="mt-5">
        <Link href="/" className="text-[#888] underline text-sm hover:text-[#FF7882]">
          Back to Site
        </Link>
      </div>
    </form>
  );
}
