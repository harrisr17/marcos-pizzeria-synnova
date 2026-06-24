import { siteConfig } from "@/lib/siteConfig";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
        {siteConfig.about.heading}
      </h1>

      {/* REPLACE: swap this block for a real interior/kitchen photo once client assets arrive */}
      <div className="mt-8 flex h-64 items-center justify-center rounded-2xl bg-accent text-sm text-primary-dark sm:h-80">
        Photo placeholder
      </div>

      <div className="mt-8 space-y-5 text-base leading-7 text-stone-700">
        {siteConfig.about.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="mt-10 flex items-center gap-4 border-t border-stone-200 pt-8">
        {/* REPLACE: swap for an owner/team photo once client assets arrive */}
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-accent text-xs text-primary-dark">
          Photo
        </div>
        <div>
          <p className="font-semibold text-stone-900">{siteConfig.about.ownerName}</p>
          <p className="text-sm text-stone-500">{siteConfig.about.ownerTitle}</p>
        </div>
      </div>
    </div>
  );
}
