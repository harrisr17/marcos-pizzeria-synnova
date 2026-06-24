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
  businessName: "Marcos Pizzeria",
  tagline: "Great Pizza. Vintage Arcade. One Unforgettable Night.",
  heroSubtext: "Some places just feed you. Marcos feeds you, entertains you, and brings you back every week. A neighborhood pizzeria seven years in the making — where the pizza is house-made, the games are vintage, and the welcome is always warm.",
  phone: "205-415-0670",
  address: "TBD — address to be confirmed by owner",
  cityState: "Birmingham, AL",
  hours: [
    { days: "Monday – Wednesday", time: "5:00 PM – 9:00 PM" },
    { days: "Thursday", time: "Closed" },
    { days: "Friday – Saturday", time: "5:00 PM – 10:00 PM" },
    { days: "Sunday", time: "5:00 PM – 9:00 PM" }
  ],
  email: "harrisr3505@gmail.com",
  social: {
    facebook: "",
    instagram: "",
  },
  navItems: [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" }
  ],
  highlights: [
    { title: "House-Made Every Night", description: "Every pizza starts with dough made fresh in-house, layered with scratch sauces and real ingredients. No shortcuts, no freezer shortcuts — just the kind of pizza worth coming back for." },
    { title: "Vintage Arcade, Right Here", description: "Pinball machines, classic arcade cabinets, and a whole lot of character. Whether you're on a date night or out with the kids, the games make the wait for your pizza part of the fun." },
    { title: "Seven Years, One Neighborhood", description: "Marcos has been a fixture in this community for seven years. Regulars become family here — and first-timers usually come back the following weekend." }
  ],
  menu: [
    {
      category: "House Specials",
      items: [
        { name: "The Marcos Signature", description: "Our most iconic pie — roasted garlic cream base, fresh mozzarella, sun-dried tomatoes, basil, and a drizzle of olive oil. The one that started it all.", price: "—" },
        { name: "Spicy Honey Pepperoni", description: "Classic red sauce, cupped pepperoni, fresh mozzarella, Mike's Hot Honey, and red pepper flakes. Sweet heat in every bite.", price: "—" },
        { name: "The Neighborhood", description: "Italian sausage, roasted red peppers, caramelized onions, black olives, and mozzarella on a house red sauce. A little bit of everything.", price: "—" },
        { name: "White Night", description: "Ricotta and olive oil base, spinach, artichoke hearts, roasted garlic, and provolone. No red sauce, all richness.", price: "—" }
      ],
    },
    {
      category: "Meat Lovers",
      items: [
        { name: "The Carnivore", description: "Pepperoni, Italian sausage, ground beef, bacon, and mozzarella on a bold house red sauce. Built for serious appetites.", price: "—" },
        { name: "BBQ Chicken", description: "Smoky BBQ sauce base, grilled chicken, red onion, cheddar-mozzarella blend, and cilantro. A crowd-pleaser every time.", price: "—" },
        { name: "Sausage & Peppers", description: "House red sauce, sweet Italian sausage, roasted green and red bell peppers, and fresh mozzarella. Classic Italian flavors, pizza style.", price: "—" }
      ],
    },
    {
      category: "Vegetarian",
      items: [
        { name: "Garden Fresh", description: "House red sauce, mushrooms, black olives, banana peppers, red onion, tomato, and mozzarella. Loaded with color and flavor.", price: "—" },
        { name: "Margherita", description: "San Marzano tomato sauce, fresh mozzarella, whole basil leaves, and a finish of extra-virgin olive oil. Simple and perfect.", price: "—" },
        { name: "Roasted Veggie", description: "Olive oil base, zucchini, eggplant, roasted cherry tomatoes, caramelized onion, and feta. Hearty enough to satisfy any appetite.", price: "—" }
      ],
    },
    {
      category: "Classic Pizzas",
      items: [
        { name: "Cheese", description: "House red sauce and whole-milk mozzarella on our fresh-made crust. The foundation of everything great.", price: "—" },
        { name: "Pepperoni", description: "A generous layer of pepperoni over house red sauce and mozzarella. The classic for a reason.", price: "—" },
        { name: "Supreme", description: "Pepperoni, sausage, mushrooms, green peppers, and onions on house red sauce and mozzarella. The full spread.", price: "—" },
        { name: "Hawaiian", description: "Ham, pineapple, and mozzarella on house red sauce. Sweet, savory, and unapologetically delicious.", price: "—" }
      ],
    },
    {
      category: "Sides & Extras",
      items: [
        { name: "Garlic Knots", description: "Twisted from our house pizza dough, brushed with garlic butter and herbs, and baked golden. Served with marinara for dipping.", price: "—" },
        { name: "Classic Caesar Salad", description: "Crisp romaine, shaved parmesan, house-made croutons, and creamy Caesar dressing. The perfect starter.", price: "—" },
        { name: "Pasta Marinara", description: "Spaghetti tossed in our slow-simmered house marinara, finished with fresh basil and parmesan.", price: "—" },
        { name: "Cannoli", description: "Classic Italian dessert — crisp shells filled with sweetened ricotta and mini chocolate chips. A perfect ending to the night.", price: "—" }
      ],
    }
  ] as MenuCategory[],
  about: {
    heading: "Seven Years of Pizza, People & Pinball",
    paragraphs: [
      "Marcos Pizzeria didn't start with a big plan — it started with a belief that a great neighborhood should have a great pizza place. Seven years ago, Riley and Tony opened their doors with a simple promise: house-made dough, real ingredients, and a space where people actually want to linger. That promise hasn't changed. What has changed is everything around it — the loyal regulars who've made Friday nights a tradition, the families who discovered the arcade and never looked back, and a community that has genuinely made Marcos its own.",
      "Riley runs the front of house with the kind of warmth that makes first-timers feel like regulars on night one. Tony runs the kitchen with the kind of quiet precision that means every pizza that comes out is something worth talking about. Together, they've built something that's harder to find than a great slice — a place with actual soul.",
      "The arcade came early and stayed because it works. Pinball machines, classic arcade cabinets, and the ambient hum of a room full of people genuinely enjoying themselves — it turns dinner into a destination. Date nights, family outings, college students between classes, longtime regulars celebrating another week — Marcos brings them all together under one red-and-white checkerboard roof. We're not competing on price or speed. We're competing on something harder to manufacture: the feeling you get when you walk in."
    ],
    ownerName: "Riley & Tony",
    ownerTitle: "Co-Founders, Marcos Pizzeria",
  },
};
