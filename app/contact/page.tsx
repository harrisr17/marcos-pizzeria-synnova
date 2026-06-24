"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/lib/siteConfig";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // REPLACE: wire this up to a real form handler (API route, email service,
    // or CRM webhook) before launch — this currently only updates local state.
    setSubmitted(true);
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">Contact Us</h1>
        <p className="mt-3 text-stone-600">We&apos;d love to hear from you.</p>
      </div>

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        {/* Info */}
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-primary-dark">Address</h3>
            <p className="mt-1 text-stone-700">{siteConfig.address}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-primary-dark">Phone</h3>
            <a href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`} className="mt-1 block text-stone-700">
              {siteConfig.phone}
            </a>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-primary-dark">Email</h3>
            <a href={`mailto:${siteConfig.email}`} className="mt-1 block text-stone-700">
              {siteConfig.email}
            </a>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-primary-dark">Hours</h3>
            <ul className="mt-1 space-y-1">
              {siteConfig.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-4 text-stone-700">
                  <span>{h.days}</span>
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
          {/* REPLACE: swap this block for a real embedded map once the address is confirmed */}
          <div className="flex h-48 items-center justify-center rounded-2xl bg-accent text-sm text-primary-dark">
            Map placeholder
          </div>
        </div>

        {/* Form */}
        <div>
          {submitted ? (
            <div className="rounded-2xl border border-primary/30 bg-accent p-6 text-center">
              <p className="font-semibold text-primary-dark">Thanks for reaching out!</p>
              <p className="mt-1 text-sm text-stone-600">We&apos;ll get back to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-stone-700">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-2.5 text-stone-900 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-stone-700">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-2.5 text-stone-900 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-stone-700">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-2.5 text-stone-900 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
