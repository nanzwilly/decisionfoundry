"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function SmallContactForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          source: typeof window !== "undefined" ? window.location.pathname : "unknown",
        }),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => {
          setStatus("idle");
          setIsOpen(false);
        }, 3000);
      } else {
        const data = await res.json();
        setErrorMessage(data.error || "Something went wrong.");
        setStatus("error");
      }
    } catch {
      setErrorMessage("Network error. Please try again.");
      setStatus("error");
    }
  };

  return (
    <>
      {/* Floating Action Button (visible when form is closed) */}
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full",
          "bg-primary-blue text-white shadow-lg transition-all hover:bg-primary-blue-dark hover:scale-110",
          "focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2",
          isOpen && "hidden"
        )}
        aria-label="Open contact form"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
          />
        </svg>
      </button>

      {/* Slide-out Form Panel */}
      <div
        className={cn(
          "fixed bottom-6 right-6 z-40 w-80 rounded-xl border border-border bg-white shadow-2xl",
          "transition-all duration-300 ease-in-out",
          isOpen
            ? "translate-y-0 opacity-100 scale-100"
            : "translate-y-4 opacity-0 scale-95 pointer-events-none"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between rounded-t-xl bg-primary-blue px-5 py-3.5">
          <h3 className="text-sm font-semibold text-white">Get in Touch</h3>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white/80 hover:text-white transition-colors"
            aria-label="Close form"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form Body */}
        <div className="p-5">
          {status === "success" ? (
            <div className="flex flex-col items-center py-6 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-sm font-semibold text-dark-gray">Message Sent!</p>
              <p className="mt-1 text-xs text-text-light">We&apos;ll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <input
                  type="text"
                  placeholder="Your Name *"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-lg border border-border px-3 py-2.5 text-sm text-dark-gray placeholder:text-text-light focus:border-primary-blue focus:outline-none focus:ring-1 focus:ring-primary-blue"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email Address *"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-lg border border-border px-3 py-2.5 text-sm text-dark-gray placeholder:text-text-light focus:border-primary-blue focus:outline-none focus:ring-1 focus:ring-primary-blue"
                />
              </div>
              <div>
                <textarea
                  placeholder="How can we help? *"
                  required
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full resize-none rounded-lg border border-border px-3 py-2.5 text-sm text-dark-gray placeholder:text-text-light focus:border-primary-blue focus:outline-none focus:ring-1 focus:ring-primary-blue"
                />
              </div>

              {status === "error" && (
                <p className="text-xs text-red-500">{errorMessage}</p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className={cn(
                  "w-full rounded-full bg-dark-gray py-2.5 text-sm font-medium text-white",
                  "transition-colors hover:bg-primary-blue",
                  "disabled:opacity-50 disabled:cursor-not-allowed"
                )}
              >
                {status === "sending" ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending...
                  </span>
                ) : (
                  "Send Message"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
