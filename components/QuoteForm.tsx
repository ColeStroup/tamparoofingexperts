"use client";

import { FormEvent, useState } from "react";

type FormStatus = "idle" | "submitting" | "success" | "error";

const serviceOptions = [
  "Roof Repair",
  "Roof Replacement",
  "Emergency Roof Repair",
  "Storm Damage Roof Repair",
  "Free Roof Inspection",
  "Other",
];

export function QuoteForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = {
      fullName: String(formData.get("fullName") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      email: String(formData.get("email") ?? ""),
      propertyAddress: String(formData.get("propertyAddress") ?? ""),
      serviceNeeded: String(formData.get("serviceNeeded") ?? ""),
      description: String(formData.get("description") ?? ""),
      preferredContactMethod: String(formData.get("preferredContactMethod") ?? ""),
      consent: formData.get("consent") === "on",
      website: String(formData.get("website") ?? ""),
    };

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        setStatus("error");
        setMessage(data.message ?? "We could not submit your request.");
        return;
      }

      event.currentTarget.reset();
      setStatus("success");
      setMessage(
        data.message ??
          "Thanks. Your request was received and our team will follow up shortly.",
      );
    } catch {
      setStatus("error");
      setMessage("Submission failed. Please call us directly for faster support.");
    }
  }

  return (
    <section
      id="quote-form"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8"
    >
      <h2 className="text-2xl font-bold text-slate-900">Request a Free Roof Inspection</h2>
      <p className="mt-2 text-sm text-slate-700">
        Submit the form and we will contact you to confirm details and scheduling.
      </p>

      <form className="mt-6 grid gap-4" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-800">
            Full Name
            <input
              name="fullName"
              required
              maxLength={120}
              className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              autoComplete="name"
            />
          </label>
          <label className="text-sm font-medium text-slate-800">
            Phone Number
            <input
              name="phone"
              required
              maxLength={25}
              className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              autoComplete="tel"
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-800">
            Email
            <input
              type="email"
              name="email"
              required
              maxLength={160}
              className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              autoComplete="email"
            />
          </label>
          <label className="text-sm font-medium text-slate-800">
            Property Address
            <input
              name="propertyAddress"
              required
              maxLength={180}
              className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              autoComplete="street-address"
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-800">
            Service Needed
            <select
              name="serviceNeeded"
              required
              className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              defaultValue=""
            >
              <option value="" disabled>
                Select a service
              </option>
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium text-slate-800">
            Preferred Contact Method
            <select
              name="preferredContactMethod"
              required
              className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              defaultValue="Phone"
            >
              <option value="Phone">Phone</option>
              <option value="Email">Email</option>
              <option value="Text">Text</option>
            </select>
          </label>
        </div>

        <label className="text-sm font-medium text-slate-800">
          Description of Problem
          <textarea
            name="description"
            required
            rows={5}
            maxLength={2500}
            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            placeholder="Tell us what you are seeing: leak location, when it started, storm date, and urgency."
          />
        </label>

        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        <label className="flex items-start gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            name="consent"
            required
            className="mt-1 h-4 w-4 rounded border-slate-300"
          />
          <span>
            I consent to be contacted about my roofing request by phone, text, or
            email.
          </span>
        </label>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="rounded-md bg-accent-500 px-5 py-3 text-sm font-semibold text-white hover:bg-accent-600 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? "Submitting..." : "Request Inspection"}
        </button>

        {status === "success" ? (
          <p className="text-sm font-medium text-emerald-700">{message}</p>
        ) : null}
        {status === "error" ? (
          <p className="text-sm font-medium text-red-700">{message}</p>
        ) : null}
      </form>
    </section>
  );
}
