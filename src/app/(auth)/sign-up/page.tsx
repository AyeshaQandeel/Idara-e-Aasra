"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { LogoIcon } from "@/components/LogoIcon";
import { saveProfile } from "@/lib/portalData";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleRegister = async (userName: string, userEmail: string) => {
    if (submitting) return;
    setSubmitting(true);

    const cleanName = userName.trim() || "New Donor";
    const cleanEmail = userEmail.trim().toLowerCase() || "donor@aasra.org";

    try {
      await saveProfile({
        name: cleanName,
        email: cleanEmail,
        phone: "",
        city: "",
        language: "English + اردو",
        memberSince: new Date().getFullYear().toString(),
      });
    } catch (error) {
      console.error("Failed to save profile:", error);
    }

    localStorage.setItem(
      "aasra_user",
      JSON.stringify({ name: cleanName, email: cleanEmail, role: "donor" })
    );
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#FBF9F4] flex items-center justify-center p-6">
      <div className="w-full max-w-[420px] bg-white rounded-[28px] shadow-[0_20px_50px_rgba(29,59,42,0.08)] border border-[#EFEAE0] overflow-hidden">
        <div className="p-8 sm:p-10">
          <div className="flex flex-col items-center text-center">
            <LogoIcon className="w-12 h-12 rounded-2xl" />
            <h1 className="text-xl font-bold text-[#1D3B2A] mt-5">
              Create your account
            </h1>
            <p className="text-xs text-[#6A756E] mt-1">
              Turn useful things into practical support
            </p>
          </div>

          <button
            type="button"
            disabled={submitting}
            onClick={() =>
              handleRegister("Google Donor", "google.donor@aasra.org")
            }
            className="w-full mt-7 flex items-center justify-center gap-3 bg-white hover:bg-[#FAF8F3] border border-[#E5DEC9] rounded-full py-3 px-4 text-xs font-semibold text-[#5C665E] transition-colors cursor-pointer disabled:opacity-60"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            Continue with Google
          </button>

          <div className="relative my-6 flex items-center justify-center">
            <div className="border-t border-[#EFEAE0] w-full" />
            <span className="bg-white px-3 text-xs text-[#8A948D]">or</span>
            <div className="border-t border-[#EFEAE0] w-full" />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleRegister(name, email);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
                Full name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full bg-[#F5F0E6] border border-transparent focus:border-[#23533A] rounded-full px-4 py-3 text-xs text-[#1D3B2A] placeholder:text-[#8A948D] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
                Email address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full bg-[#F5F0E6] border border-transparent focus:border-[#23533A] rounded-full px-4 py-3 text-xs text-[#1D3B2A] placeholder:text-[#8A948D] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="w-full bg-[#F5F0E6] border border-transparent focus:border-[#23533A] rounded-full px-4 py-3 pr-10 text-xs text-[#1D3B2A] placeholder:text-[#8A948D] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8A948D] hover:text-[#23533A]"
                >
                  {showPass ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#23533A] hover:bg-[#1B422E] text-white text-xs font-semibold py-3.5 rounded-full transition-colors mt-2 cursor-pointer disabled:opacity-60"
            >
              {submitting ? "Creating account..." : "Continue ▸"}
            </button>
          </form>

          <p className="text-center text-xs text-[#6A756E] mt-7">
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className="font-bold text-[#23533A] hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>

        <div className="bg-[#FAF7F2] border-t border-[#F0EAE0] py-3 text-center">
          <span className="text-[11px] font-medium text-[#E06D2B]">
            Development mode
          </span>
        </div>
      </div>
    </div>
  );
}