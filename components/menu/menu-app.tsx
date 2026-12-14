"use client"

import * as React from "react"
import Image from "next/image"
import { AnimatePresence, MotionConfig, motion } from "motion/react"
import { ArrowUp, ChevronDown, Flame, Leaf, Moon, Search, Sun, X } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import { IMAGES, MENU, formatPrice, type MenuCategory, type MenuItem } from "@/lib/menu-data"
import {
  STRINGS,
  categoryTagline,
  categoryTitle,
  itemDescription,
  itemName,
  type Lang,
  type Strings,
} from "@/lib/i18n"
import { useLang, useTheme } from "@/lib/preferences"
import { AnimatedLogo, Logo, LogoMark } from "./logo"

type Selected = { item: MenuItem; category: MenuCategory }
type OnSelect = (item: MenuItem, category: MenuCategory) => void

const LangContext = React.createContext<{ lang: Lang; t: Strings }>({
  lang: "en",
  t: STRINGS.en,
})
const useI18n = () => React.useContext(LangContext)

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
}

const CONTAINER = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8"

export function MenuApp() {
  const { lang } = useLang()
  const t = STRINGS[lang]
  const i18n = React.useMemo(() => ({ lang, t }), [lang, t])

  const [query, setQuery] = React.useState("")
  const [active, setActive] = React.useState(MENU[0].id)
  const [selected, setSelected] = React.useState<Selected | null>(null)
  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [showTop, setShowTop] = React.useState(false)
  // The bar only shows its own language/theme controls once it sticks (the hero has them before that).
  const [stuck, setStuck] = React.useState(false)
  const chipsRef = React.useRef<HTMLElement>(null)

  const open: OnSelect = (item, category) => {
    setSelected({ item, category })
    setDialogOpen(true)
  }

  // Scroll-spy: highlight the category currently on screen.
  React.useEffect(() => {
    if (query) return
    const sections = MENU.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => !!el
    )
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: "-140px 0px -55% 0px" }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [query])

  // Keep the active chip visible in the horizontal bar (phones/tablets).
  React.useEffect(() => {
    const bar = chipsRef.current
    const chip = bar?.querySelector<HTMLElement>(`[data-chip="${active}"]`)
    if (!bar || !chip || bar.scrollWidth <= bar.clientWidth) return
    bar.scrollTo({
      left: chip.offsetLeft - bar.clientWidth / 2 + chip.clientWidth / 2,
      behavior: "smooth",
    })
  }, [active, lang])

  React.useEffect(() => {
    const anchor = document.getElementById("menu-anchor")
    const onScroll = () => {
      setShowTop(window.scrollY > 800)
      setStuck(!!anchor && window.scrollY >= anchor.offsetTop - 1)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const goTo = (id: string) => {
    setQuery("")
    setActive(id)
    requestAnimationFrame(() =>
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    )
  }

  const onSearch = (value: string) => {
    setQuery(value)
    const anchor = document.getElementById("menu-anchor")
    if (anchor && window.scrollY > anchor.offsetTop) {
      window.scrollTo({ top: anchor.offsetTop })
    }
  }

  const popular = React.useMemo(
    () =>
      MENU.flatMap((category) =>
        category.items.filter((i) => i.popular).map((item) => ({ item, category }))
      ),
    []
  )

  // Search matches both languages, whichever is showing.
  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    const has = (s?: string) => !!s && s.toLowerCase().includes(q)
    return MENU.map((category) => ({
      category,
      items: category.items.filter(
        (i) =>
          has(i.name) || has(i.am) || has(category.title) || has(category.titleAm)
      ),
    })).filter((g) => g.items.length > 0)
  }, [query])

  const resultCount = results.reduce((n, g) => n + g.items.length, 0)

  return (
    <LangContext.Provider value={i18n}>
      <MotionConfig reducedMotion="user">
        <div className="chalkboard min-h-svh text-foreground">
          <Hero />

          <div id="menu-anchor" aria-hidden />
          {/* Sticky search + preferences + category navigation */}
          <div
            id="menu"
            className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl supports-backdrop-filter:bg-background/70"
          >
            <div className={cn(CONTAINER, "flex items-center gap-2 pt-3")}>
              <AnimatePresence initial={false}>
                {stuck && (
                  <motion.button
                    key="bar-logo"
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: "auto" }}
                    exit={{ opacity: 0, width: 0 }}
                    transition={{ duration: 0.25 }}
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    aria-label={t.backToTop}
                    className="hidden shrink-0 overflow-hidden sm:block"
                  >
                    <LogoMark className="mr-2 w-24 lg:w-28" sizes="112px" />
                  </motion.button>
                )}
              </AnimatePresence>
              <div className="relative min-w-0 flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => onSearch(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchLabel}
                  type="search"
                  enterKeyHint="search"
                  className="h-11 rounded-full border-border bg-foreground/[0.04] pr-10 pl-10 text-base shadow-none [&::-webkit-search-cancel-button]:hidden md:text-sm"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    aria-label={t.clearSearch}
                    className="absolute top-1/2 right-1.5 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                  >
                    <X className="size-4" />
                  </button>
                )}
              </div>
              <AnimatePresence initial={false}>
                {stuck && (
                  <motion.div
                    key="prefs"
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: "auto" }}
                    exit={{ opacity: 0, width: 0 }}
                    transition={{ duration: 0.25 }}
                    className="-my-1 overflow-hidden py-1"
                  >
                    <Preferences idPrefix="bar" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <nav
              ref={chipsRef}
              aria-label={t.categories}
              className={cn(
                CONTAINER,
                "no-scrollbar flex gap-2 overflow-x-auto py-3 xl:flex-wrap xl:justify-center xl:overflow-visible"
              )}
            >
              {MENU.map((c) => {
                const isActive = !query && active === c.id
                return (
                  <Button
                    key={c.id}
                    data-chip={c.id}
                    variant="ghost"
                    size="sm"
                    onClick={() => goTo(c.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative isolate h-9 shrink-0 rounded-full border border-border px-3.5 text-sm font-medium text-foreground/70 hover:bg-foreground/5 hover:text-foreground",
                      isActive &&
                        "border-transparent text-brand-foreground hover:bg-transparent hover:text-brand-foreground"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="chip-bg"
                        className="absolute inset-0 -z-10 rounded-full bg-brand shadow-[0_4px_20px_oklch(0.86_0.17_91/0.35)]"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span aria-hidden>{c.emoji}</span>
                    {categoryTitle(c, lang)}
                  </Button>
                )
              })}
            </nav>
          </div>

          <main className={cn(CONTAINER, "pb-16")}>
            <AnimatePresence mode="wait">
              {query ? (
                <motion.section
                  key="search"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="min-h-[60svh] pt-6"
                >
                  <p className="mb-4 text-sm text-muted-foreground" aria-live="polite">
                    {t.results(resultCount, query.trim())}
                  </p>
                  {results.length === 0 ? (
                    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border py-14 text-center">
                      <LogoMark className="w-32 opacity-70" />
                      <p className="font-medium">{t.nothingFound}</p>
                      <p className="px-4 text-sm text-muted-foreground">{t.tryAnother}</p>
                    </div>
                  ) : (
                    <div className="space-y-8">
                      {results.map(({ category, items }) => (
                        <div key={category.id}>
                          <h3 className="mb-1 font-heading text-xl tracking-wide text-brand-ink uppercase">
                            {category.emoji} {categoryTitle(category, lang)}
                          </h3>
                          <ItemList items={items} category={category} onSelect={open} />
                        </div>
                      ))}
                    </div>
                  )}
                </motion.section>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <PopularRow items={popular} onSelect={open} />
                  {MENU.map((category) => (
                    <CategorySection key={category.id} category={category} onSelect={open} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          <Footer />

          <AnimatePresence>
            {showTop && (
              <motion.div
                initial={{ opacity: 0, scale: 0.6, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.6, y: 20 }}
                className="fixed right-4 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 sm:right-6"
              >
                <Button
                  size="icon-lg"
                  aria-label={t.backToTop}
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="size-12 rounded-full bg-brand text-brand-foreground shadow-[0_8px_30px_oklch(0.86_0.17_91/0.4)] hover:bg-brand/90"
                >
                  <ArrowUp className="size-5" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

          <ItemDialog selected={selected} open={dialogOpen} onOpenChange={setDialogOpen} />
        </div>
      </MotionConfig>
    </LangContext.Provider>
  )
}

/* ------------------------------------------------------------------ */

/** Language segmented control (አማ | EN) + light/dark toggle. */
function Preferences({ idPrefix, onDark }: { idPrefix: string; onDark?: boolean }) {
  const { lang, setLang } = useLang()
  const { theme, setTheme } = useTheme()
  const t = STRINGS[lang]
  const options: { value: Lang; label: string }[] = [
    { value: "am", label: "አማ" },
    { value: "en", label: "EN" },
  ]
  const shell = onDark
    ? "border-white/20 bg-black/35 text-white backdrop-blur-md"
    : "border-border bg-foreground/[0.04] text-foreground"

  return (
    <div className="flex shrink-0 items-center gap-2">
      <div
        role="radiogroup"
        aria-label={t.language}
        className={cn("isolate flex h-11 items-center rounded-full border p-1", shell)}
      >
        {options.map((o) => {
          const selected = lang === o.value
          return (
            <button
              key={o.value}
              role="radio"
              aria-checked={selected}
              lang={o.value}
              onClick={() => setLang(o.value)}
              className={cn(
                "relative h-full min-w-10 rounded-full px-2.5 text-sm font-bold transition-colors",
                selected ? "text-brand-foreground" : "opacity-70 hover:opacity-100"
              )}
            >
              {selected && (
                <motion.span
                  layoutId={`${idPrefix}-lang`}
                  className="absolute inset-0 -z-10 rounded-full bg-brand"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              {o.label}
            </button>
          )
        })}
      </div>
      <Button
        variant="outline"
        size="icon"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        aria-label={theme === "dark" ? t.toLight : t.toDark}
        title={theme === "dark" ? t.toLight : t.toDark}
        className={cn(
          "size-11 overflow-hidden rounded-full",
          onDark
            ? "border-white/20 bg-black/35 text-white backdrop-blur-md hover:bg-black/55 hover:text-white dark:border-white/20 dark:bg-black/35 dark:hover:bg-black/55"
            : "border-border bg-foreground/[0.04] hover:bg-foreground/10"
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid place-items-center"
          >
            {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </motion.span>
        </AnimatePresence>
      </Button>
    </div>
  )
}

function Hero() {
  const { lang, t } = useI18n()
  return (
    // The hero always sits on a dark photo, so its text stays light in both themes.
    <header className="relative isolate overflow-hidden bg-black text-white">
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
        className="absolute inset-0 -z-10"
      >
        <Image src={IMAGES.hero} alt="" fill preload sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/70 to-black/90" />

      <div className={cn(CONTAINER, "flex justify-end pt-[max(1rem,env(safe-area-inset-top))]")}>
        <Preferences idPrefix="hero" onDark />
      </div>

      <div className="mx-auto flex min-h-[calc(85svh-3.75rem)] max-w-3xl flex-col items-center justify-center px-6 pt-4 pb-14 text-center sm:pb-20">
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="w-[min(80vw,20rem)] sm:w-96 lg:w-[28rem]"
        >
          <AnimatedLogo />
        </motion.div>

        <h1
          key={lang}
          className="mt-4 flex font-heading text-6xl leading-[1.1] tracking-wide text-white sm:text-7xl lg:text-8xl"
        >
          {Array.from(t.menu).map((ch, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40, rotate: -8 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: 0.35 + i * 0.08, type: "spring", stiffness: 260, damping: 18 }}
            >
              {ch}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-4 max-w-md text-balance text-white/80 sm:text-lg"
        >
          {t.heroTagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05 }}
          className="mt-5 flex flex-wrap justify-center gap-2"
        >
          {t.heroBadges.map((b) => (
            <Badge
              key={b}
              variant="outline"
              className="h-7 border-white/15 bg-white/5 px-3 text-white/85 backdrop-blur"
            >
              {b}
            </Badge>
          ))}
        </motion.div>

        <motion.a
          href="#menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="mt-10 flex flex-col items-center gap-1 text-xs font-semibold tracking-[0.2em] text-brand uppercase"
        >
          {t.viewMenu}
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>
            <ChevronDown className="size-5" />
          </motion.span>
        </motion.a>
      </div>
    </header>
  )
}

function Price({ value, className }: { value: number; className?: string }) {
  const { t } = useI18n()
  return (
    <span className={cn("shrink-0 font-bold whitespace-nowrap text-brand-ink tabular-nums", className)}>
      {formatPrice(value)}
      <span className="ml-1 text-[0.75em] font-medium opacity-75">{t.currency}</span>
    </span>
  )
}

function PopularRow({ items, onSelect }: { items: Selected[]; onSelect: OnSelect }) {
  const { lang, t } = useI18n()
  return (
    <section className="pt-7 sm:pt-10">
      <motion.div {...fadeUp} className="mb-3 flex items-center gap-2">
        <Flame className="size-5 text-brand-ink" />
        <h2 className="font-heading text-2xl tracking-wide uppercase sm:text-3xl">{t.mostPopular}</h2>
      </motion.div>
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:-mx-8 lg:scroll-px-8 lg:gap-4 lg:px-8">
        {items.map(({ item, category }, i) => (
          <motion.button
            key={item.name}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.4 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(item, category)}
            className="group w-[42vw] max-w-56 min-w-40 shrink-0 snap-start rounded-xl text-left sm:w-52 lg:w-56"
          >
            <Card className="gap-0 overflow-hidden border-0 bg-card py-0 shadow-sm ring-1 ring-border transition-shadow group-hover:shadow-lg group-hover:ring-brand/60">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image ?? category.image}
                  alt={itemName(item, lang)}
                  fill
                  sizes="(min-width: 1024px) 224px, (min-width: 640px) 208px, 42vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute bottom-2 left-2 rounded-full bg-brand px-2 py-0.5 text-xs font-bold text-brand-foreground">
                  {formatPrice(item.price)} {t.currency}
                </span>
              </div>
              <div className="p-3">
                <p className="truncate text-sm font-semibold">{itemName(item, lang)}</p>
                <p className="truncate text-xs text-muted-foreground">{categoryTitle(category, lang)}</p>
              </div>
            </Card>
          </motion.button>
        ))}
      </div>
    </section>
  )
}

function CategorySection({ category, onSelect }: { category: MenuCategory; onSelect: OnSelect }) {
  const { lang, t } = useI18n()
  return (
    <section id={category.id} className="scroll-mt-32 pt-10 sm:pt-14" aria-labelledby={`${category.id}-title`}>
      <motion.div {...fadeUp}>
        {/* Banner sits on a photo with a dark overlay, so its text stays light in both themes. */}
        <Card className="relative isolate h-36 justify-end gap-0 overflow-hidden border-0 bg-black py-0 shadow-md ring-1 ring-border sm:h-44 lg:h-52">
          <Image
            src={category.image}
            alt=""
            fill
            sizes="(min-width: 1152px) 1088px, 100vw"
            className="-z-10 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/60 to-black/10" />
          <div className="p-5 sm:p-7">
            <div className="flex items-center gap-2">
              <span className="text-2xl sm:text-3xl" aria-hidden>{category.emoji}</span>
              <h2
                id={`${category.id}-title`}
                className="font-heading text-3xl tracking-wide text-brand uppercase sm:text-4xl lg:text-5xl"
              >
                {categoryTitle(category, lang)}
              </h2>
            </div>
            <p className="mt-1 text-sm text-white/80 sm:text-base">{categoryTagline(category, lang)}</p>
          </div>
          <Badge className="absolute top-3 right-3 bg-black/55 text-white backdrop-blur">
            {t.items(category.items.length)}
          </Badge>
        </Card>
      </motion.div>
      <ItemList items={category.items} category={category} onSelect={onSelect} />
    </section>
  )
}

function ItemList({
  items,
  category,
  onSelect,
}: {
  items: MenuItem[]
  category: MenuCategory
  onSelect: OnSelect
}) {
  const { lang, t } = useI18n()
  return (
    <ul className="mt-2 grid md:grid-cols-2 md:gap-x-8 lg:gap-x-12">
      {items.map((item, i) => {
        const description = itemDescription(item, lang)
        return (
          <motion.li
            key={item.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.35, delay: Math.min((i % 8) * 0.03, 0.2) }}
            className="border-b border-border"
          >
            <button
              onClick={() => onSelect(item, category)}
              className="group flex min-h-16 w-full items-center gap-3 rounded-xl px-2 py-3 text-left transition-colors hover:bg-foreground/[0.04] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:bg-foreground/[0.07]"
            >
              {item.image && (
                <div className="relative size-14 shrink-0 overflow-hidden rounded-lg ring-1 ring-border">
                  <Image src={item.image} alt="" fill sizes="56px" className="object-cover" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-end gap-2">
                  <span className="flex min-w-0 items-center gap-1.5 font-semibold text-foreground transition-colors group-hover:text-brand-ink">
                    <span className="truncate">{itemName(item, lang)}</span>
                    {item.popular && <Flame className="size-3.5 shrink-0 text-brand-ink" aria-label={t.popular} />}
                    {item.fasting && (
                      <Leaf className="size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-label={t.fasting} />
                    )}
                  </span>
                  <span className="dotted-leader mb-1.5 min-w-3 flex-1" aria-hidden />
                  <Price value={item.price} />
                </div>
                {description && (
                  <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{description}</p>
                )}
              </div>
            </button>
          </motion.li>
        )
      })}
    </ul>
  )
}

function ItemDialog({
  selected,
  open,
  onOpenChange,
}: {
  selected: Selected | null
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { lang, t } = useI18n()
  if (!selected) return null
  const { item, category } = selected
  return (
    <Dialog open={open} onOpenChange={(o) => onOpenChange(o)}>
      <DialogContent className="max-h-[90svh] gap-0 overflow-y-auto border-0 bg-card p-0 ring-border sm:max-w-md">
        <div className="relative aspect-[16/10] shrink-0">
          <Image
            src={item.image ?? category.image}
            alt={itemName(item, lang)}
            fill
            sizes="(min-width: 640px) 448px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
        </div>
        <div className="space-y-3 p-5 pt-0">
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="outline">
              {category.emoji} {categoryTitle(category, lang)}
            </Badge>
            {item.popular && (
              <Badge className="bg-brand text-brand-foreground">
                <Flame /> {t.popular}
              </Badge>
            )}
            {item.fasting && (
              <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                <Leaf /> {t.fasting}
              </Badge>
            )}
          </div>
          <DialogTitle className="font-heading text-3xl leading-tight tracking-wide uppercase">
            {itemName(item, lang)}
          </DialogTitle>
          <p className="-mt-1 text-sm text-muted-foreground" lang={lang === "am" ? "en" : "am"}>
            {lang === "am" ? item.name : item.am}
          </p>
          <DialogDescription>
            {itemDescription(item, lang) ?? categoryTagline(category, lang)}
          </DialogDescription>
          <Separator />
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{t.price}</span>
            <Price value={item.price} className="font-heading text-3xl font-normal" />
          </div>
          <p className="text-center text-xs text-muted-foreground">{t.orderNote}</p>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function Footer() {
  const { t } = useI18n()
  return (
    // Always dark so the logo (white outline, black lettering) reads well in both themes.
    <footer className="relative overflow-hidden bg-[#0b0b0b] pb-[max(5rem,env(safe-area-inset-bottom))] text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-brand" aria-hidden />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] max-w-[120vw] -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" aria-hidden />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 pt-14 text-center">
        <motion.div {...fadeUp} className="w-56 sm:w-72">
          <Logo sizes="288px" className="w-full" />
        </motion.div>
        <motion.p
          {...fadeUp}
          className="mt-8 max-w-xs font-heading text-5xl leading-[1.05] text-brand uppercase sm:max-w-none"
        >
          {t.thankYou}
        </motion.p>
        <p className="mt-3 text-lg font-bold text-white/85">{t.thankYouAlt}</p>
        <Separator className="my-6 w-24 bg-white/15" />
        <p className="text-xs font-medium text-white/60">{t.footerNote}</p>
      </div>
    </footer>
  )
}
