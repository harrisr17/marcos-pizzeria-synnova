import { siteConfig } from "@/lib/siteConfig";

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">Our Menu</h1>
        <p className="mt-3 text-stone-600">{siteConfig.tagline}</p>
      </div>

      <div className="mt-12 space-y-12">
        {siteConfig.menu.map((category) => (
          <div key={category.category}>
            <h2 className="border-b-2 border-primary pb-2 text-xl font-bold text-primary-dark">
              {category.category}
            </h2>
            <ul className="mt-6 space-y-5">
              {category.items.map((item) => (
                <li key={item.name} className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-stone-900">{item.name}</h3>
                    <p className="mt-1 text-sm text-stone-600">{item.description}</p>
                  </div>
                  <span className="shrink-0 font-semibold text-primary-dark">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* REPLACE: note about dietary needs / allergens — adjust per client */}
      <p className="mt-12 text-center text-sm text-stone-500">
        Please let your server know about any allergies or dietary restrictions.
      </p>
    </div>
  );
}
