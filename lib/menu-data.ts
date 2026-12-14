export type MenuItem = {
  name: string
  price: number
  description?: string
  popular?: boolean
  fasting?: boolean
  image?: string
}

export type MenuCategory = {
  id: string
  title: string
  emoji: string
  tagline: string
  image: string
  items: MenuItem[]
}

// Photos from Unsplash (free license), stored locally so the menu loads fast on mobile data.
const img = (name: string) => `/menu/${name}.jpg`

export const IMAGES = {
  hero: img("hero"),
  burger: img("burger"),
  burgerAlt: img("burgerAlt"),
  pizza: img("pizza"),
  pizzaAlt: img("pizzaAlt"),
  sandwich: img("sandwich"),
  burrito: img("burrito"),
  chicken: img("chicken"),
  combo: img("combo"),
  traditional: img("traditional"),
  tibs: img("tibs"),
  pasta: img("pasta"),
  juice: img("juice"),
  orange: img("orange"),
  drinks: img("drinks"),
  extra: img("extra"),
}

export const CURRENCY = "Br"

export const MENU: MenuCategory[] = [
  {
    id: "burger",
    title: "Burger",
    emoji: "🍔",
    tagline: "Juicy, stacked and made fresh to order",
    image: IMAGES.burger,
    items: [
      { name: "New Jumbo Burger", price: 950, popular: true, image: IMAGES.hero, description: "Our biggest burger — double stacked and fully loaded." },
      { name: "Special Burger", price: 720, popular: true, image: IMAGES.burgerAlt, description: "The house favourite with all the special toppings." },
      { name: "Chicken Burger", price: 740, description: "Crispy chicken fillet, fresh lettuce and sauce." },
      { name: "Tuna Burger", price: 600, description: "Tuna patty with fresh vegetables." },
      { name: "Beef Burger", price: 550, description: "Classic beef patty in a toasted bun." },
      { name: "Cheese Burger", price: 580, description: "Beef patty topped with melted cheese." },
      { name: "Egg Burger", price: 580, description: "Burger topped with a fried egg." },
    ],
  },
  {
    id: "pizza",
    title: "Pizza",
    emoji: "🍕",
    tagline: "Hot from the oven, cheesy to the last slice",
    image: IMAGES.pizza,
    items: [
      { name: "Meba Special Pizza", price: 900, popular: true, image: IMAGES.pizzaAlt, description: "Our signature pizza with the house toppings." },
      { name: "Chicken Pizza", price: 850 },
      { name: "Tuna Pizza", price: 800 },
      { name: "Beef Pizza", price: 750 },
      { name: "Margherita Pizza", price: 660, description: "Tomato sauce, mozzarella and herbs." },
      { name: "Tuna Fasting Pizza", price: 700, fasting: true },
      { name: "Vegetable with Cheese Pizza", price: 680 },
      { name: "Vegetable Pizza", price: 650 },
      { name: "Meba Mini Pizza", price: 690 },
    ],
  },
  {
    id: "sandwich",
    title: "Sandwich",
    emoji: "🥪",
    tagline: "Toasted, layered and perfect any time",
    image: IMAGES.sandwich,
    items: [
      { name: "Special Club Sandwich", price: 750, popular: true },
      { name: "Tuna Club Sandwich", price: 730 },
      { name: "Beef Club Sandwich", price: 700 },
      { name: "Cheese Sandwich", price: 450 },
      { name: "Avocado Sandwich", price: 300 },
      { name: "Egg Sandwich", price: 350 },
      { name: "Vegetable Sandwich", price: 280 },
    ],
  },
  {
    id: "burrito",
    title: "Burrito & Shawarma",
    emoji: "🌯",
    tagline: "Wrapped warm and packed with flavour",
    image: IMAGES.burrito,
    items: [
      { name: "Chicken Burrito", price: 750 },
      { name: "Shawarma", price: 600, popular: true },
      { name: "Beef Burrito", price: 600 },
      { name: "Tuna Burrito", price: 630 },
      { name: "Vegetable Burrito", price: 450 },
    ],
  },
  {
    id: "chicken",
    title: "Chicken",
    emoji: "🍗",
    tagline: "Golden roasted and perfect for sharing",
    image: IMAGES.chicken,
    items: [
      { name: "Roasted Chicken (Full)", price: 3500, description: "A whole roasted chicken — great for sharing." },
      { name: "Roasted Chicken (Half)", price: 2000 },
      { name: "Chicken Drum", price: 950 },
      { name: "Chicken Wing", price: 750 },
    ],
  },
  {
    id: "combo",
    title: "Combo & Rice",
    emoji: "🍛",
    tagline: "Hearty plates that fill you up",
    image: IMAGES.combo,
    items: [
      { name: "Meba Special Combo", price: 1250, popular: true, description: "Our signature combo platter." },
      { name: "Meba Combo", price: 950 },
      { name: "Non-Fasting Combo", price: 800 },
      { name: "Fasting Combo", price: 550, fasting: true },
      { name: "Rice with Chicken", price: 550 },
      { name: "Rice with Meat", price: 490 },
      { name: "Rice with Vegetable", price: 400 },
      { name: "Rice", price: 350 },
      { name: "Half Half", price: 430 },
      { name: "Chips", price: 200 },
    ],
  },
  {
    id: "traditional",
    title: "Traditional Food",
    emoji: "🫓",
    tagline: "Ethiopian classics, made the way you love",
    image: IMAGES.traditional,
    items: [
      { name: "Special Tibs Firfir", price: 550, popular: true, image: IMAGES.tibs, description: "Sautéed beef tossed with injera in spiced sauce." },
      { name: "Tibs", price: 550, image: IMAGES.tibs, description: "Sautéed beef cubes with onion and pepper." },
      { name: "Tibs Firfir", price: 450, description: "Tibs mixed with shredded injera." },
      { name: "Quanta Firfir", price: 480, description: "Dried beef (quanta) with injera in spicy sauce." },
      { name: "Firfir with Tuna", price: 480 },
      { name: "Normal Firfir", price: 350, description: "Shredded injera in spiced sauce." },
      { name: "Dulet", price: 450, description: "Finely minced meat sautéed with spices." },
      { name: "Enkulal Firfir", price: 350, description: "Ethiopian-style scrambled eggs." },
      { name: "Enkulal Firfir Besiga", price: 450, description: "Scrambled eggs with meat." },
      { name: "Special Fetira", price: 380, description: "Flaky layered pastry, special style." },
      { name: "Normal Fetira", price: 300, description: "Flaky layered pastry." },
      { name: "Normal Chechebsa", price: 300, description: "Shredded flatbread with spiced butter." },
      { name: "Special Full", price: 250, description: "Mashed fava beans, special style." },
      { name: "Normal Full", price: 200, description: "Mashed fava beans." },
      { name: "Tegabino", price: 350, description: "Thick shiro served bubbling hot." },
      { name: "Shiro Feses", price: 300, description: "Smooth chickpea stew." },
      { name: "Fasting Sambussa", price: 350, fasting: true },
      { name: "Non-Fasting Sambussa", price: 400 },
    ],
  },
  {
    id: "pasta",
    title: "Pasta",
    emoji: "🍝",
    tagline: "Comforting bowls, cooked fresh",
    image: IMAGES.pasta,
    items: [
      { name: "Pasta with Chicken", price: 500 },
      { name: "Pasta with Tuna", price: 490 },
      { name: "Pasta with Meat", price: 480 },
      { name: "Pasta with Egg", price: 450 },
      { name: "Pasta with Vegetable", price: 400 },
      { name: "Pasta with Tomato", price: 350 },
    ],
  },
  {
    id: "juice",
    title: "Juice & Shakes",
    emoji: "🥤",
    tagline: "Freshly blended, naturally refreshing",
    image: IMAGES.juice,
    items: [
      { name: "Meba Special Juice", price: 250, popular: true, image: IMAGES.juice, description: "Our signature mixed fresh-fruit juice." },
      { name: "Protein Juice", price: 250 },
      { name: "Banana with Peanut", price: 250 },
      { name: "Pineapple Juice", price: 250 },
      { name: "Orange Juice", price: 230, image: IMAGES.orange },
      { name: "Strawberry Juice", price: 230 },
      { name: "Mango Juice", price: 220 },
      { name: "Papaya Juice", price: 200 },
      { name: "Banana Juice", price: 200 },
      { name: "Avocado Juice", price: 200 },
      { name: "Watermelon Juice", price: 200 },
      { name: "Avocado Milkshake", price: 250 },
      { name: "Strawberry Milkshake", price: 250 },
      { name: "Banana Milkshake", price: 250 },
      { name: "Mango Milkshake", price: 250 },
    ],
  },
  {
    id: "drinks",
    title: "Soft Drinks & Coffee",
    emoji: "☕",
    tagline: "Cold drinks, water and coffee",
    image: IMAGES.drinks,
    items: [
      { name: "Plastic Soft Drink", price: 90 },
      { name: "Soft Drink", price: 70 },
      { name: "Novida", price: 70 },
      { name: "Ambo Water", price: 70 },
      { name: "Water 2 Litre", price: 80 },
      { name: "Water 1 Litre", price: 65 },
      { name: "Water ½ Litre", price: 50 },
      { name: "Coffee", price: 40 },
    ],
  },
  {
    id: "extra",
    title: "Extras",
    emoji: "🧀",
    tagline: "Make it just the way you like",
    image: IMAGES.extra,
    items: [
      { name: "Extra Cheese", price: 150 },
      { name: "Ketchup", price: 100 },
      { name: "Mayonnaise", price: 70 },
    ],
  },
]

export const formatPrice = (n: number) =>
  `${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
