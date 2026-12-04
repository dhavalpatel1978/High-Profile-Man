/*
  PRODUCT CATALOGUE
  Edit this array to change products, prices, descriptions, or images.
  The rest of the site automatically uses these details.
*/
const PRODUCTS = [
  {
    id: 1,
    slug: "daily-face-wash",
    name: "Daily Clarity Face Wash",
    category: "Cleanse",
    price: 299,
    size: "100 ml",
    image: "images/face-wash.svg",
    imageAlt: "HIGH PROFILE MAN Daily Clarity Face Wash tube",
    shortDescription: "A fresh-start gel cleanser that lifts oil, sweat and city grime without drying skin.",
    description: "Made for the everyday pace. This low-foam gel wash clears away excess oil and impurities while leaving skin comfortable, balanced and ready for what is next.",
    benefits: ["Removes excess oil without tightness", "Fresh, clean finish", "Suitable for everyday use"],
    ingredients: "Niacinamide, glycerin and aloe vera",
    howToUse: "Massage one pump over damp skin for 30 seconds, then rinse. Use morning and night.",
    badge: "Daily essential"
  },
  {
    id: 2,
    slug: "daily-moisturizer",
    name: "Hydra Command Moisturizer",
    category: "Hydrate",
    price: 399,
    size: "50 g",
    image: "images/moisturizer.svg",
    imageAlt: "HIGH PROFILE MAN Hydra Command Moisturizer jar",
    shortDescription: "A weightless daily moisturizer with long-lasting hydration and a natural, matte finish.",
    description: "Hydra Command delivers the comfort of a rich moisturizer without a heavy feel. It absorbs quickly, supports the skin barrier and leaves a clean, confident finish.",
    benefits: ["Lightweight, non-greasy texture", "Helps skin feel soft and hydrated", "Matte finish for daily wear"],
    ingredients: "Hyaluronic acid, ceramides and vitamin E",
    howToUse: "Apply a pea-sized amount on clean face and neck. Use after cleansing, morning and night.",
    badge: "Best seller"
  },
  {
    id: 3,
    slug: "daily-sunscreen",
    name: "Shield Mode Sunscreen SPF 50",
    category: "Protect",
    price: 499,
    size: "50 g",
    image: "images/sunscreen.svg",
    imageAlt: "HIGH PROFILE MAN Shield Mode SPF 50 Sunscreen tube",
    shortDescription: "Broad-spectrum daily protection with a clear, no-white-cast finish for Indian skin tones.",
    description: "Shield Mode is your final morning step. Its comfortable, fast-absorbing formula gives broad-spectrum SPF 50 protection with no greasy residue or visible white cast.",
    benefits: ["Broad-spectrum SPF 50 protection", "No white cast", "Comfortable under daily wear"],
    ingredients: "Broad-spectrum UV filters, niacinamide and vitamin E",
    howToUse: "Apply generously as the last step of your morning routine. Reapply every 2–3 hours when outdoors.",
    badge: "SPF 50"
  }
];

window.PRODUCTS = PRODUCTS;

