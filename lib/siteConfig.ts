// REPLACE: This entire file is regenerated per-client by the deployment
// pipeline (shared/tools/vercel_client.py). Every page imports from here —
// edit values, not page markup, to re-brand the site.

export type MenuItem = {
  name: string;
  description: string;
  price: string;
};

export type MenuCategory = {
  category: string;
  items: MenuItem[];
};

export const siteConfig = {
  // REPLACE: business name — shown in header, footer, and page titles
  businessName: "Bella Cucina",

  // REPLACE: short tagline shown in the hero section
  tagline: "Authentic Italian, Made Fresh Daily",

  // REPLACE: one-paragraph hero description
  heroSubtext:
    "Family recipes passed down three generations, served in a warm dining room just down the street.",

  // REPLACE: phone number, shown in header and contact page
  phone: "(555) 123-4567",

  // REPLACE: street address
  address: "123 Main Street, Anytown, ST 12345",

  // REPLACE: city/state shown in footer and meta description
  cityState: "Anytown, ST",

  // REPLACE: hours of operation
  hours: [
    { days: "Mon – Thu", time: "11:00 AM – 9:00 PM" },
    { days: "Fri – Sat", time: "11:00 AM – 10:00 PM" },
    { days: "Sunday", time: "12:00 PM – 8:00 PM" },
  ],

  // REPLACE: email shown on contact page
  email: "hello@example.com",

  // REPLACE: social links — leave blank string to hide a given icon
  social: {
    facebook: "",
    instagram: "",
  },

  // REPLACE: nav items — keep to 4 pages unless the template structure changes
  navItems: [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  // REPLACE: three highlight cards on the home page
  highlights: [
    {
      title: "Fresh Ingredients",
      description: "Sourced daily from local markets — nothing frozen, nothing rushed.",
    },
    {
      title: "Family Recipes",
      description: "Dishes handed down through three generations of our family.",
    },
    {
      title: "Cozy Atmosphere",
      description: "A warm dining room that feels like a second home.",
    },
  ],

  // REPLACE: full menu — grouped by category
  menu: [
    {
      category: "Appetizers",
      items: [
        { name: "Bruschetta", description: "Grilled bread, tomato, basil, garlic", price: "$9" },
        { name: "Calamari", description: "Lightly fried, served with marinara", price: "$12" },
        { name: "Caprese Salad", description: "Fresh mozzarella, tomato, basil, balsamic", price: "$11" },
      ],
    },
    {
      category: "Entrees",
      items: [
        { name: "Margherita Pizza", description: "San Marzano tomato, mozzarella, basil", price: "$16" },
        { name: "Fettuccine Alfredo", description: "Housemade pasta, parmesan cream sauce", price: "$18" },
        { name: "Chicken Parmigiana", description: "Breaded chicken, marinara, mozzarella", price: "$21" },
        { name: "Eggplant Lasagna", description: "Layered eggplant, ricotta, marinara", price: "$19" },
      ],
    },
    {
      category: "Desserts",
      items: [
        { name: "Tiramisu", description: "Espresso-soaked ladyfingers, mascarpone", price: "$8" },
        { name: "Cannoli", description: "Crisp shell, sweet ricotta filling", price: "$7" },
      ],
    },
    {
      category: "Drinks",
      items: [
        { name: "House Wine", description: "Red or white, ask your server", price: "$9" },
        { name: "Italian Soda", description: "Several flavors available", price: "$4" },
        { name: "Espresso", description: "Single or double shot", price: "$3" },
      ],
    },
  ] as MenuCategory[],

  // REPLACE: about page story copy
  about: {
    heading: "Our Story",
    paragraphs: [
      "Bella Cucina opened its doors with one simple goal: bring the warmth of a family kitchen to everyone who walks through the door.",
      "Every recipe on our menu has been in the family for generations, refined over decades and served with the same care today as it was when we started.",
      "We're proud to be part of this neighborhood, and we can't wait to welcome you to our table.",
    ],
    ownerName: "The Rossi Family",
    ownerTitle: "Owners",
  },
};
