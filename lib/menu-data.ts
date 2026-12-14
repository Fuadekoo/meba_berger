export type MenuItem = {
  /** English name (also used as a stable key) */
  name: string
  /** Amharic name */
  am: string
  price: number
  description?: string
  descriptionAm?: string
  popular?: boolean
  fasting?: boolean
  image?: string
}

export type MenuCategory = {
  id: string
  title: string
  titleAm: string
  emoji: string
  tagline: string
  taglineAm: string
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

export const MENU: MenuCategory[] = [
  {
    id: "burger",
    title: "Burger",
    titleAm: "በርገር",
    emoji: "🍔",
    tagline: "Juicy, stacked and made fresh to order",
    taglineAm: "ሲታዘዝ ትኩስ ተዘጋጅቶ የሚቀርብ ጣፋጭ በርገር",
    image: IMAGES.burger,
    items: [
      { name: "New Jumbo Burger", am: "አዲስ ጃምቦ በርገር", price: 950, popular: true, image: IMAGES.hero, description: "Our biggest burger — double stacked and fully loaded.", descriptionAm: "ትልቁ በርገራችን — ድርብ እና ሙሉ በሙሉ የተሞላ።" },
      { name: "Special Burger", am: "ስፔሻል በርገር", price: 720, popular: true, image: IMAGES.burgerAlt, description: "The house favourite with all the special toppings.", descriptionAm: "የቤቱ ተወዳጅ በርገር በልዩ ማጣፈጫዎች።" },
      { name: "Chicken Burger", am: "የዶሮ በርገር", price: 740, description: "Crispy chicken fillet, fresh lettuce and sauce.", descriptionAm: "ክራንቺ የዶሮ ስጋ፣ ትኩስ ሰላጣ እና ሶስ።" },
      { name: "Tuna Burger", am: "የቱና በርገር", price: 600, description: "Tuna patty with fresh vegetables.", descriptionAm: "የቱና ፓቲ ከትኩስ አትክልት ጋር።" },
      { name: "Beef Burger", am: "የበሬ ስጋ በርገር", price: 550, description: "Classic beef patty in a toasted bun.", descriptionAm: "ክላሲክ የበሬ ስጋ ፓቲ በተጠበሰ ዳቦ።" },
      { name: "Cheese Burger", am: "ቺዝ በርገር", price: 580, description: "Beef patty topped with melted cheese.", descriptionAm: "የበሬ ስጋ ፓቲ ከቀለጠ አይብ ጋር።" },
      { name: "Egg Burger", am: "የእንቁላል በርገር", price: 580, description: "Burger topped with a fried egg.", descriptionAm: "በተጠበሰ እንቁላል የተሞላ በርገር።" },
    ],
  },
  {
    id: "pizza",
    title: "Pizza",
    titleAm: "ፒዛ",
    emoji: "🍕",
    tagline: "Hot from the oven, cheesy to the last slice",
    taglineAm: "ከምድጃ ትኩስ፣ እስከ መጨረሻው ቁራሽ በአይብ የተሞላ",
    image: IMAGES.pizza,
    items: [
      { name: "Meba Special Pizza", am: "መባ ስፔሻል ፒዛ", price: 900, popular: true, image: IMAGES.pizzaAlt, description: "Our signature pizza with the house toppings.", descriptionAm: "የቤቱ ልዩ ፒዛ በልዩ ማጣፈጫዎች።" },
      { name: "Chicken Pizza", am: "የዶሮ ፒዛ", price: 850 },
      { name: "Tuna Pizza", am: "የቱና ፒዛ", price: 800 },
      { name: "Beef Pizza", am: "የበሬ ስጋ ፒዛ", price: 750 },
      { name: "Margherita Pizza", am: "ማርጋሪታ ፒዛ", price: 660, description: "Tomato sauce, mozzarella and herbs.", descriptionAm: "የቲማቲም ሶስ፣ ሞዛሬላ አይብ እና ቅመማ ቅመም።" },
      { name: "Tuna Fasting Pizza", am: "የጾም ቱና ፒዛ", price: 700, fasting: true },
      { name: "Vegetable with Cheese Pizza", am: "የአትክልት ፒዛ በአይብ", price: 680 },
      { name: "Vegetable Pizza", am: "የአትክልት ፒዛ", price: 650 },
      { name: "Meba Mini Pizza", am: "መባ ሚኒ ፒዛ", price: 690 },
    ],
  },
  {
    id: "sandwich",
    title: "Sandwich",
    titleAm: "ሳንድዊች",
    emoji: "🥪",
    tagline: "Toasted, layered and perfect any time",
    taglineAm: "የተጠበሰ፣ የተደራረበ — በማንኛውም ሰዓት የሚመች",
    image: IMAGES.sandwich,
    items: [
      { name: "Special Club Sandwich", am: "ስፔሻል ክለብ ሳንድዊች", price: 750, popular: true },
      { name: "Tuna Club Sandwich", am: "የቱና ክለብ ሳንድዊች", price: 730 },
      { name: "Beef Club Sandwich", am: "የበሬ ስጋ ክለብ ሳንድዊች", price: 700 },
      { name: "Cheese Sandwich", am: "ቺዝ ሳንድዊች", price: 450 },
      { name: "Avocado Sandwich", am: "የአቮካዶ ሳንድዊች", price: 300 },
      { name: "Egg Sandwich", am: "የእንቁላል ሳንድዊች", price: 350 },
      { name: "Vegetable Sandwich", am: "የአትክልት ሳንድዊች", price: 280 },
    ],
  },
  {
    id: "burrito",
    title: "Burrito & Shawarma",
    titleAm: "ቡሪቶ እና ሻዋርማ",
    emoji: "🌯",
    tagline: "Wrapped warm and packed with flavour",
    taglineAm: "ሞቅ ብሎ የተጠቀለለ፣ በጣዕም የተሞላ",
    image: IMAGES.burrito,
    items: [
      { name: "Chicken Burrito", am: "የዶሮ ቡሪቶ", price: 750 },
      { name: "Shawarma", am: "ሻዋርማ", price: 600, popular: true },
      { name: "Beef Burrito", am: "የበሬ ስጋ ቡሪቶ", price: 600 },
      { name: "Tuna Burrito", am: "የቱና ቡሪቶ", price: 630 },
      { name: "Vegetable Burrito", am: "የአትክልት ቡሪቶ", price: 450 },
    ],
  },
  {
    id: "chicken",
    title: "Chicken",
    titleAm: "ዶሮ",
    emoji: "🍗",
    tagline: "Golden roasted and perfect for sharing",
    taglineAm: "ወርቃማ ጥብስ — ለመጋራት ምቹ",
    image: IMAGES.chicken,
    items: [
      { name: "Roasted Chicken (Full)", am: "ሙሉ የተጠበሰ ዶሮ", price: 3500, description: "A whole roasted chicken — great for sharing.", descriptionAm: "ሙሉ የተጠበሰ ዶሮ — ለመጋራት ምርጥ።" },
      { name: "Roasted Chicken (Half)", am: "ግማሽ የተጠበሰ ዶሮ", price: 2000 },
      { name: "Chicken Drum", am: "የዶሮ እግር", price: 950 },
      { name: "Chicken Wing", am: "የዶሮ ክንፍ", price: 750 },
    ],
  },
  {
    id: "combo",
    title: "Combo & Rice",
    titleAm: "ኮምቦ እና ሩዝ",
    emoji: "🍛",
    tagline: "Hearty plates that fill you up",
    taglineAm: "የሚያጠግቡ ሙሉ ምግቦች",
    image: IMAGES.combo,
    items: [
      { name: "Meba Special Combo", am: "መባ ስፔሻል ኮምቦ", price: 1250, popular: true, description: "Our signature combo platter.", descriptionAm: "የቤቱ ልዩ ኮምቦ።" },
      { name: "Meba Combo", am: "መባ ኮምቦ", price: 950 },
      { name: "Non-Fasting Combo", am: "የፍስክ ኮምቦ", price: 800 },
      { name: "Fasting Combo", am: "የጾም ኮምቦ", price: 550, fasting: true },
      { name: "Rice with Chicken", am: "ሩዝ በዶሮ", price: 550 },
      { name: "Rice with Meat", am: "ሩዝ በስጋ", price: 490 },
      { name: "Rice with Vegetable", am: "ሩዝ በአትክልት", price: 400 },
      { name: "Rice", am: "ሩዝ", price: 350 },
      { name: "Half Half", am: "ሀልፍ ሀልፍ", price: 430 },
      { name: "Chips", am: "ችፕስ", price: 200 },
    ],
  },
  {
    id: "traditional",
    title: "Traditional Food",
    titleAm: "የሀገር ባህል ምግብ",
    emoji: "🫓",
    tagline: "Ethiopian classics, made the way you love",
    taglineAm: "እርስዎ በሚወዱት መንገድ የተዘጋጁ የኢትዮጵያ ምግቦች",
    image: IMAGES.traditional,
    items: [
      { name: "Special Tibs Firfir", am: "ስፔሻል ጥብስ ፍርፍር", price: 550, popular: true, image: IMAGES.tibs, description: "Sautéed beef tossed with injera in spiced sauce.", descriptionAm: "የተጠበሰ ስጋ ከእንጀራ ጋር በቅመም ሶስ።" },
      { name: "Tibs", am: "ጥብስ", price: 550, image: IMAGES.tibs, description: "Sautéed beef cubes with onion and pepper.", descriptionAm: "በሽንኩርት እና በቃሪያ የተጠበሰ ስጋ።" },
      { name: "Tibs Firfir", am: "ጥብስ ፍርፍር", price: 450, description: "Tibs mixed with shredded injera.", descriptionAm: "ጥብስ ከተፈረፈረ እንጀራ ጋር።" },
      { name: "Quanta Firfir", am: "ቋንጣ ፍርፍር", price: 480, description: "Dried beef (quanta) with injera in spicy sauce.", descriptionAm: "ቋንጣ ከእንጀራ ጋር በቅመም ሶስ።" },
      { name: "Firfir with Tuna", am: "ፍርፍር በቱና", price: 480 },
      { name: "Normal Firfir", am: "ኖርማል ፍርፍር", price: 350, description: "Shredded injera in spiced sauce.", descriptionAm: "የተፈረፈረ እንጀራ በቅመም ሶስ።" },
      { name: "Dulet", am: "ዱለት", price: 450, description: "Finely minced meat sautéed with spices.", descriptionAm: "በቅመም የተዘጋጀ የተከተፈ ስጋ።" },
      { name: "Enkulal Firfir", am: "እንቁላል ፍርፍር", price: 350, description: "Ethiopian-style scrambled eggs.", descriptionAm: "በሀገራችን አሰራር የተዘጋጀ እንቁላል።" },
      { name: "Enkulal Firfir Besiga", am: "እንቁላል ፍርፍር በስጋ", price: 450, description: "Scrambled eggs with meat.", descriptionAm: "እንቁላል ፍርፍር ከስጋ ጋር።" },
      { name: "Special Fetira", am: "ስፔሻል ፈጢራ", price: 380, description: "Flaky layered pastry, special style.", descriptionAm: "ልዩ ተደራራቢ ፈጢራ።" },
      { name: "Normal Fetira", am: "ኖርማል ፈጢራ", price: 300, description: "Flaky layered pastry.", descriptionAm: "ተደራራቢ ፈጢራ።" },
      { name: "Normal Chechebsa", am: "ኖርማል ጨጨብሳ", price: 300, description: "Shredded flatbread with spiced butter.", descriptionAm: "በቅቤ እና በበርበሬ የተለወሰ ቂጣ።" },
      { name: "Special Full", am: "ስፔሻል ፉል", price: 250, description: "Mashed fava beans, special style.", descriptionAm: "ልዩ የፉል አዘገጃጀት።" },
      { name: "Normal Full", am: "ኖርማል ፉል", price: 200, description: "Mashed fava beans.", descriptionAm: "የተፈጨ ባቄላ።" },
      { name: "Tegabino", am: "ተጋቢኖ", price: 350, description: "Thick shiro served bubbling hot.", descriptionAm: "እየተንተከተከ የሚቀርብ ወፍራም ሽሮ።" },
      { name: "Shiro Feses", am: "ሽሮ ፈሰስ", price: 300, description: "Smooth chickpea stew.", descriptionAm: "ቀጭን የሽሮ ወጥ።" },
      { name: "Fasting Sambussa", am: "የጾም ሳምቡሳ", price: 350, fasting: true },
      { name: "Non-Fasting Sambussa", am: "የፍስክ ሳምቡሳ", price: 400 },
    ],
  },
  {
    id: "pasta",
    title: "Pasta",
    titleAm: "ፓስታ",
    emoji: "🍝",
    tagline: "Comforting bowls, cooked fresh",
    taglineAm: "ትኩስ ተዘጋጅቶ የሚቀርብ ፓስታ",
    image: IMAGES.pasta,
    items: [
      { name: "Pasta with Chicken", am: "ፓስታ በዶሮ", price: 500 },
      { name: "Pasta with Tuna", am: "ፓስታ በቱና", price: 490 },
      { name: "Pasta with Meat", am: "ፓስታ በስጋ", price: 480 },
      { name: "Pasta with Egg", am: "ፓስታ በእንቁላል", price: 450 },
      { name: "Pasta with Vegetable", am: "ፓስታ በአትክልት", price: 400 },
      { name: "Pasta with Tomato", am: "ፓስታ በቲማቲም", price: 350 },
    ],
  },
  {
    id: "juice",
    title: "Juice & Shakes",
    titleAm: "ጭማቂ እና ሼክ",
    emoji: "🥤",
    tagline: "Freshly blended, naturally refreshing",
    taglineAm: "ትኩስ ተፈጭቶ የሚቀርብ፣ የሚያረካ",
    image: IMAGES.juice,
    items: [
      { name: "Meba Special Juice", am: "መባ ስፔሻል ጭማቂ", price: 250, popular: true, image: IMAGES.juice, description: "Our signature mixed fresh-fruit juice.", descriptionAm: "የቤቱ ልዩ የተቀላቀለ ትኩስ ፍራፍሬ ጭማቂ።" },
      { name: "Protein Juice", am: "ፕሮቲን ጭማቂ", price: 250 },
      { name: "Banana with Peanut", am: "ሙዝ በኦቾሎኒ", price: 250 },
      { name: "Pineapple Juice", am: "የአናናስ ጭማቂ", price: 250 },
      { name: "Orange Juice", am: "የብርቱካን ጭማቂ", price: 230, image: IMAGES.orange },
      { name: "Strawberry Juice", am: "የእንጆሪ ጭማቂ", price: 230 },
      { name: "Mango Juice", am: "የማንጎ ጭማቂ", price: 220 },
      { name: "Papaya Juice", am: "የፓፓያ ጭማቂ", price: 200 },
      { name: "Banana Juice", am: "የሙዝ ጭማቂ", price: 200 },
      { name: "Avocado Juice", am: "የአቮካዶ ጭማቂ", price: 200 },
      { name: "Watermelon Juice", am: "የሀብሀብ ጭማቂ", price: 200 },
      { name: "Avocado Milkshake", am: "የአቮካዶ ሚልክሼክ", price: 250 },
      { name: "Strawberry Milkshake", am: "የእንጆሪ ሚልክሼክ", price: 250 },
      { name: "Banana Milkshake", am: "የሙዝ ሚልክሼክ", price: 250 },
      { name: "Mango Milkshake", am: "የማንጎ ሚልክሼክ", price: 250 },
    ],
  },
  {
    id: "drinks",
    title: "Soft Drinks & Coffee",
    titleAm: "ለስላሳ መጠጦች እና ቡና",
    emoji: "☕",
    tagline: "Cold drinks, water and coffee",
    taglineAm: "ቀዝቃዛ መጠጦች፣ ውሃ እና ቡና",
    image: IMAGES.drinks,
    items: [
      { name: "Plastic Soft Drink", am: "የፕላስቲክ ለስላሳ", price: 90 },
      { name: "Soft Drink", am: "ለስላሳ", price: 70 },
      { name: "Novida", am: "ኖቪዳ", price: 70 },
      { name: "Ambo Water", am: "አምቦ ውሃ", price: 70 },
      { name: "Water 2 Litre", am: "ውሃ 2 ሊትር", price: 80 },
      { name: "Water 1 Litre", am: "ውሃ 1 ሊትር", price: 65 },
      { name: "Water ½ Litre", am: "ውሃ ½ ሊትር", price: 50 },
      { name: "Coffee", am: "ቡና", price: 40 },
    ],
  },
  {
    id: "extra",
    title: "Extras",
    titleAm: "ተጨማሪዎች",
    emoji: "🧀",
    tagline: "Make it just the way you like",
    taglineAm: "እንደወደዱት ያድርጉት",
    image: IMAGES.extra,
    items: [
      { name: "Extra Cheese", am: "ተጨማሪ አይብ", price: 150 },
      { name: "Ketchup", am: "ኬቻፕ", price: 100 },
      { name: "Mayonnaise", am: "ማዮኔዝ", price: 70 },
    ],
  },
]

export const formatPrice = (n: number) =>
  n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
