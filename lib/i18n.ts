import type { MenuCategory, MenuItem } from "./menu-data"

export type Lang = "am" | "en"

export const DEFAULT_LANG: Lang = "en"

export const STRINGS = {
  am: {
    menu: "ሜኑ",
    heroTagline: "በርገር፣ ፒዛ፣ የባህል ምግብ እና ትኩስ ጭማቂ — በፍቅር የተዘጋጀ።",
    heroBadges: ["🍔 በርገር", "🍕 ፒዛ", "🫓 የባህል ምግብ", "🥤 ትኩስ ጭማቂ"],
    viewMenu: "ሜኑውን ይመልከቱ",
    searchPlaceholder: "ሜኑ ይፈልጉ…",
    searchLabel: "ሜኑውን ይፈልጉ",
    clearSearch: "ፍለጋውን አጽዳ",
    results: (n: number, q: string) => `ለ“${q}” ${n} ውጤት ተገኝቷል`,
    nothingFound: "ምንም አልተገኘም",
    tryAnother: "ሌላ ቃል ይሞክሩ፣ ለምሳሌ “ጭማቂ” ወይም “ጥብስ”።",
    mostPopular: "በብዛት የሚወደዱ",
    popular: "ተወዳጅ",
    fasting: "የጾም",
    items: (n: number) => `${n} ዓይነት`,
    price: "ዋጋ",
    currency: "ብር",
    orderNote: "እባክዎ ለአስተናጋጃችን ይዘዙ — ትኩስ አድርገን ወደ ጠረጴዛዎ እናመጣለን።",
    thankYou: "ስለመጡ እናመሰግናለን!",
    thankYouAlt: "Thank you for coming",
    footerNote: "መባ ጁስ እና በርገር · ዋጋዎች በኢትዮጵያ ብር ናቸው",
    backToTop: "ወደ ላይ ተመለስ",
    toLight: "ብሩህ ገጽታ",
    toDark: "ጨለማ ገጽታ",
    language: "ቋንቋ",
    categories: "የምግብ ዓይነቶች",
  },
  en: {
    menu: "MENU",
    heroTagline: "Burgers, pizza, traditional food & fresh juices — made with love.",
    heroBadges: ["🍔 Burgers", "🍕 Pizza", "🫓 Traditional", "🥤 Fresh Juice"],
    viewMenu: "View menu",
    searchPlaceholder: "Search menu…",
    searchLabel: "Search the menu",
    clearSearch: "Clear search",
    results: (n: number, q: string) => `${n} result${n === 1 ? "" : "s"} for “${q}”`,
    nothingFound: "Nothing found",
    tryAnother: "Try another word, like “juice” or “tibs”.",
    mostPopular: "Most Popular",
    popular: "Popular",
    fasting: "Fasting",
    items: (n: number) => `${n} items`,
    price: "Price",
    currency: "Br",
    orderNote: "Please order with our staff — we’ll bring it fresh to your table.",
    thankYou: "Thank you for coming",
    thankYouAlt: "ስለመጡ እናመሰግናለን!",
    footerNote: "Meba Juice & Burger · Prices in Ethiopian Birr",
    backToTop: "Back to top",
    toLight: "Light mode",
    toDark: "Dark mode",
    language: "Language",
    categories: "Menu categories",
  },
} as const

export type Strings = (typeof STRINGS)[Lang]

export const itemName = (item: MenuItem, lang: Lang) => (lang === "am" ? item.am : item.name)

export const itemDescription = (item: MenuItem, lang: Lang) =>
  lang === "am" ? item.descriptionAm : item.description

export const categoryTitle = (c: MenuCategory, lang: Lang) => (lang === "am" ? c.titleAm : c.title)

export const categoryTagline = (c: MenuCategory, lang: Lang) =>
  lang === "am" ? c.taglineAm : c.tagline
