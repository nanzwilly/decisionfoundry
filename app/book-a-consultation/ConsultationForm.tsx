"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/Button";

export default function ConsultationForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      projectDetails: formData.get("projectDetails"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to submit");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="py-8 text-center">
        <div className="mb-4 text-4xl">&#10003;</div>
        <h4 className="mb-2 text-xl font-semibold text-dark-gray font-heading">
          Thank You!
        </h4>
        <p className="text-text-secondary">
          We&apos;ve received your request. A strategist will be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="name"
          className="mb-1.5 block text-sm font-medium text-dark-gray"
        >
          Name<span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="w-full rounded-lg border border-border px-4 py-3 text-sm text-dark-gray placeholder:text-text-light focus:border-primary-blue focus:outline-none focus:ring-1 focus:ring-primary-blue"
          placeholder="Your name"
        />
      </div>
      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-sm font-medium text-dark-gray"
        >
          Company Email ID<span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="w-full rounded-lg border border-border px-4 py-3 text-sm text-dark-gray placeholder:text-text-light focus:border-primary-blue focus:outline-none focus:ring-1 focus:ring-primary-blue"
          placeholder="you@company.com"
        />
      </div>
      <div>
        <label
          htmlFor="phone"
          className="mb-1.5 block text-sm font-medium text-dark-gray"
        >
          Phone Number
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          className="w-full rounded-lg border border-border px-4 py-3 text-sm text-dark-gray placeholder:text-text-light focus:border-primary-blue focus:outline-none focus:ring-1 focus:ring-primary-blue"
          placeholder="+1 (555) 000-0000"
        />
      </div>
      <div>
        <label
          htmlFor="projectDetails"
          className="mb-1.5 block text-sm font-medium text-dark-gray"
        >
          Give us a few details about your project<span className="text-red-500">*</span>
        </label>
        <textarea
          id="projectDetails"
          name="projectDetails"
          required
          rows={4}
          className="w-full rounded-lg border border-border px-4 py-3 text-sm text-dark-gray placeholder:text-text-light focus:border-primary-blue focus:outline-none focus:ring-1 focus:ring-primary-blue resize-none"
          placeholder="Give us a few details about your project"
        />
      </div>
      <div>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center rounded-md bg-dark-gray px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-black disabled:opacity-50"
        >
          {status === "submitting" ? "Submitting..." : "Let's Get Started"}
        </button>
      </div>
      {status === "error" && (
        <p className="text-sm text-red-500">
          Something went wrong. Please try again or email us at
          sales@decisionfoundry.com.
        </p>
      )}
    </form>
  );
}
