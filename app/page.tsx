import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-accent">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-20 text-center md:py-28">
          {/* REPLACE: swap this block for a real hero photo once client assets arrive */}
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
            {siteConfig.businessName}
          </h1>
          <p className="max-w-xl text-lg text-primary-dark sm:text-xl">{siteConfig.tagline}</p>
          <p className="max-w-2xl text-base text-stone-600">{siteConfig.heroSubtext}</p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/menu"
              className="rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              View Menu
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-primary px-7 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 sm:grid-cols-3">
          {siteConfig.highlights.map((h) => (
            <div key={h.title} className="rounded-2xl border border-stone-200 p-6 text-center">
              <h3 className="text-lg font-semibold text-stone-900">{h.title}</h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">{h.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Hours & location strip */}
      <section className="bg-stone-900">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-400">Hours Today</h3>
            <p className="mt-1 text-white">{siteConfig.hours[0].time}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-400">Location</h3>
            <p className="mt-1 text-white">{siteConfig.address}</p>
          </div>
          <Link
            href="/contact"
            className="rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            Get Directions
          </Link>
        </div>
      </section>
    </>
  );
}
