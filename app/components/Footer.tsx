import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-900 text-stone-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-bold text-white">{siteConfig.businessName}</h3>
          <p className="mt-2 text-sm leading-6 text-stone-400">{siteConfig.tagline}</p>
          {(siteConfig.social.facebook || siteConfig.social.instagram) && (
            <div className="mt-4 flex gap-4">
              {siteConfig.social.facebook && (
                <a
                  href={siteConfig.social.facebook}
                  aria-label="Facebook"
                  className="text-stone-400 hover:text-white"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.45 2.91h-2.33V22c4.78-.79 8.44-4.94 8.44-9.94Z" />
                  </svg>
                </a>
              )}
              {siteConfig.social.instagram && (
                <a
                  href={siteConfig.social.instagram}
                  aria-label="Instagram"
                  className="text-stone-400 hover:text-white"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    <path d="M12 2.2c2.7 0 3 .01 4.1.06 1 .05 1.6.2 1.9.35.5.2.85.45 1.2.8.35.35.6.7.8 1.2.15.3.3.9.35 1.9.05 1.1.06 1.4.06 4.1s-.01 3-.06 4.1c-.05 1-.2 1.6-.35 1.9-.2.5-.45.85-.8 1.2-.35.35-.7.6-1.2.8-.3.15-.9.3-1.9.35-1.1.05-1.4.06-4.1.06s-3-.01-4.1-.06c-1-.05-1.6-.2-1.9-.35-.5-.2-.85-.45-1.2-.8-.35-.35-.6-.7-.8-1.2-.15-.3-.3-.9-.35-1.9C2.21 15 2.2 14.7 2.2 12s.01-3 .06-4.1c.05-1 .2-1.6.35-1.9.2-.5.45-.85.8-1.2.35-.35.7-.6 1.2-.8.3-.15.9-.3 1.9-.35C7.7 2.21 8 2.2 12 2.2Zm0 1.8c-2.66 0-2.97.01-4.02.06-.8.04-1.23.17-1.52.28-.38.15-.65.32-.94.6-.28.3-.45.56-.6.94-.1.29-.24.72-.28 1.52C4.59 8.46 4.58 8.77 4.58 11.43v1.14c0 2.66.01 2.97.06 4.02.04.8.17 1.23.28 1.52.15.38.32.65.6.94.3.28.56.45.94.6.29.1.72.24 1.52.28 1.05.05 1.36.06 4.02.06h1.14c2.66 0 2.97-.01 4.02-.06.8-.04 1.23-.17 1.52-.28.38-.15.65-.32.94-.6.28-.3.45-.56.6-.94.1-.29.24-.72.28-1.52.05-1.05.06-1.36.06-4.02v-1.14c0-2.66-.01-2.97-.06-4.02-.04-.8-.17-1.23-.28-1.52a2.5 2.5 0 0 0-.6-.94 2.5 2.5 0 0 0-.94-.6c-.29-.1-.72-.24-1.52-.28A55 55 0 0 0 12.57 4H12Zm0 3.47a5.53 5.53 0 1 1 0 11.06 5.53 5.53 0 0 1 0-11.06Zm0 1.8a3.72 3.72 0 1 0 0 7.45 3.72 3.72 0 0 0 0-7.45Zm5.76-2.7a1.33 1.33 0 1 1-2.66 0 1.33 1.33 0 0 1 2.66 0Z" />
                  </svg>
                </a>
              )}
            </div>
          )}
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-stone-400">Hours</h4>
          <ul className="mt-3 space-y-1 text-sm">
            {siteConfig.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span className="text-stone-400">{h.days}</span>
                <span>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-stone-400">Visit</h4>
          <p className="mt-3 text-sm">{siteConfig.address}</p>
          <p className="mt-1 text-sm">{siteConfig.cityState}</p>
          <a href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`} className="mt-2 block text-sm hover:text-white">
            {siteConfig.phone}
          </a>
          <a href={`mailto:${siteConfig.email}`} className="mt-1 block text-sm hover:text-white">
            {siteConfig.email}
          </a>
        </div>
      </div>

      <div className="border-t border-stone-800 px-6 py-5 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} {siteConfig.businessName}. All rights reserved. ·{" "}
        <Link href="/contact" className="hover:text-stone-300">
          Contact
        </Link>
      </div>
    </footer>
  );
}
