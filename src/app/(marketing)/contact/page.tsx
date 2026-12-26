"use client";

import { useState } from "react";
import { Phone, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="font-urdu text-lg text-[#C88A36] font-semibold" dir="rtl">
              ہم سننے کے لیے حاضر ہیں
            </p>
            <h1 className="text-4xl font-extrabold text-[#23533A] mt-2">
              Talk to the team.
            </h1>
            <p className="text-sm text-[#5C665E] mt-3 leading-relaxed max-w-sm">
              Questions about a pickup, a partnership or what makes a useful donation?
              We&apos;re here.
            </p>
          </div>

          <div className="bg-[#EFE6D8] rounded-2xl p-6 space-y-2 max-w-sm">
            <div className="flex items-center gap-2 text-xs font-bold text-[#23533A]">
              <Phone className="w-4 h-4 text-[#C88A36]" />
              <span>Foundation contact</span>
            </div>
            <p className="text-xs text-[#5C665E] leading-relaxed">
              Phone and email details are being finalised.
              <br />
              For now, please use this form and our team will respond.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#EAE4D7] rounded-3xl p-8 md:p-10 shadow-xs">
          <span className="text-[11px] font-bold tracking-[0.18em] text-[#C88A36] uppercase">
            SEND A NOTE
          </span>

          {submitted ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#23533A] mx-auto" />
              <h3 className="text-lg font-bold text-[#23533A]">Message received</h3>
              <p className="text-xs text-[#646E66]">
                Thank you for reaching out. Our Lahore team will get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-semibold text-[#23533A] underline pt-2"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-5 mt-5"
            >
              <div>
                <label className="block text-xs font-semibold text-[#23533A] mb-2">
                  Your name <span className="text-[#C88A36]">*</span>
                </label>
                <input
                  type="text"
                  required
                  className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#23533A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#23533A] mb-2">
                  Email address <span className="text-[#C88A36]">*</span>
                </label>
                <input
                  type="email"
                  required
                  className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#23533A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#23533A] mb-2">
                  How can we help? <span className="text-[#C88A36]">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#23533A]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#23533A] hover:bg-[#1B422E] text-white text-sm font-semibold py-3.5 rounded-full transition-colors shadow-sm cursor-pointer"
              >
                Send message
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
