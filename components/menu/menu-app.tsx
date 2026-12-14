"use client"

import * as React from "react"
import Image from "next/image"
import { AnimatePresence, MotionConfig, motion } from "motion/react"
import { ArrowUp, ChevronDown, Flame, Leaf, Search, X } from "lucide-react"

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
import {
  CURRENCY,
  IMAGES,
  MENU,
  formatPrice,
  type MenuCategory,
  type MenuItem,
} from "@/lib/menu-data"
import { BurgerMark, Logo } from "./logo"

type Selected = { item: MenuItem; category: MenuCategory }

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
}

export function MenuApp() {
  const [query, setQuery] = React.useState("")
  const [active, setActive] = React.useState(MENU[0].id)
  const [selected, setSelected] = React.useState<Selected | null>(null)
  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [showTop, setShowTop] = React.useState(false)
  const chipsRef = React.useRef<HTMLDivElement>(null)

  const open = (item: MenuItem, category: MenuCategory) => {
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

  // Keep the active chip visible in the horizontal bar.
  React.useEffect(() => {
    const bar = chipsRef.current
    const chip = bar?.querySelector<HTMLElement>(`[data-chip="${active}"]`)
    if (!bar || !chip) return
    bar.scrollTo({
      left: chip.offsetLeft - bar.clientWidth / 2 + chip.clientWidth / 2,
      behavior: "smooth",
    })
  }, [active])

  React.useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 800)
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

  const popular = React.useMemo(
    () =>
      MENU.flatMap((category) =>
        category.items
          .filter((i) => i.popular)
          .map((item) => ({ item, category }))
      ),
    []
  )

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return MENU.map((category) => ({
      category,
      items: category.items.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          category.title.toLowerCase().includes(q)
      ),
    })).filter((g) => g.items.length > 0)
  }, [query])

  return (
    <MotionConfig reducedMotion="user">
      <div className="chalkboard min-h-screen text-foreground">
        <Hero />

        <div id="menu-anchor" aria-hidden />
        {/* Sticky search + category navigation */}
        <div
          id="menu"
          className="sticky top-0 z-40 border-b border-white/5 bg-background/85 backdrop-blur-xl supports-backdrop-filter:bg-background/70"
        >
          <div className="mx-auto max-w-3xl px-4 pt-3">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  const menu = document.getElementById("menu-anchor")
                  if (menu && window.scrollY > menu.offsetTop) {
                    window.scrollTo({ top: menu.offsetTop })
                  }
                }}
                placeholder="Search burgers, pizza, juice…"
                aria-label="Search the menu"
                className="h-11 rounded-full border-white/10 bg-white/5 pr-10 pl-9 text-base md:text-sm"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>
          </div>
          <div
            ref={chipsRef}
            className="no-scrollbar mx-auto flex max-w-3xl gap-2 overflow-x-auto px-4 py-3"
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
                  className={cn(
                    "relative shrink-0 rounded-full border border-white/10 px-3.5 text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white",
                    isActive && "border-transparent text-brand-foreground hover:bg-transparent hover:text-brand-foreground"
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
                  {c.title}
                </Button>
              )
            })}
          </div>
        </div>

        <main className="mx-auto max-w-3xl px-4 pb-16">
          <AnimatePresence mode="wait">
            {query ? (
              <motion.section
                key="search"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="pt-6"
              >
                <p className="mb-4 text-sm text-muted-foreground">
                  {results.reduce((n, g) => n + g.items.length, 0)} result(s) for{" "}
                  <span className="font-semibold text-foreground">“{query}”</span>
                </p>
                {results.length === 0 ? (
                  <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-white/10 py-14 text-center">
                    <BurgerMark className="h-12 w-16 opacity-60" />
                    <p className="font-medium">Nothing found</p>
                    <p className="text-sm text-muted-foreground">Try another word, like “juice” or “tibs”.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {results.map(({ category, items }) => (
                      <div key={category.id}>
                        <h3 className="mb-1 font-heading text-xl tracking-wide text-brand uppercase">
                          {category.emoji} {category.title}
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
              className="fixed right-4 bottom-5 z-50"
            >
              <Button
                size="icon-lg"
                aria-label="Back to top"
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
  )
}

/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <header className="relative isolate overflow-hidden">
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
        className="absolute inset-0 -z-10"
      >
        <Image
          src={IMAGES.hero}
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/75 to-background" />

      <div className="mx-auto flex min-h-[78svh] max-w-3xl flex-col items-center justify-center px-6 pt-10 pb-14 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Logo />
        </motion.div>

        <h1 className="mt-6 flex font-heading text-7xl leading-none tracking-wide text-white sm:text-8xl">
          {"MENU".split("").map((ch, i) => (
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
          className="mt-4 max-w-sm text-balance text-white/75"
        >
          Burgers, pizza, traditional food & fresh juices — made with love.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05 }}
          className="mt-5 flex flex-wrap justify-center gap-2"
        >
          {["🍔 Burgers", "🍕 Pizza", "🫓 Traditional", "🥤 Fresh Juice"].map((t) => (
            <Badge key={t} variant="outline" className="h-7 border-white/15 bg-white/5 px-3 text-white/85 backdrop-blur">
              {t}
            </Badge>
          ))}
        </motion.div>

        <motion.a
          href="#menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="mt-10 flex flex-col items-center gap-1 text-xs font-semibold tracking-[0.25em] text-brand uppercase"
        >
          View menu
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>
            <ChevronDown className="size-5" />
          </motion.span>
        </motion.a>
      </div>
    </header>
  )
}

function PopularRow({
  items,
  onSelect,
}: {
  items: Selected[]
  onSelect: (item: MenuItem, category: MenuCategory) => void
}) {
  return (
    <section className="pt-7">
      <motion.div {...fadeUp} className="mb-3 flex items-center gap-2">
        <Flame className="size-5 text-brand" />
        <h2 className="font-heading text-2xl tracking-wide uppercase">Most Popular</h2>
      </motion.div>
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2">
        {items.map(({ item, category }, i) => (
          <motion.button
            key={item.name}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.4 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(item, category)}
            className="group w-44 shrink-0 snap-start text-left sm:w-52"
          >
            <Card className="gap-0 overflow-hidden border-0 bg-card/80 py-0 ring-1 ring-white/10 transition-shadow group-hover:ring-brand/50">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image ?? category.image}
                  alt={item.name}
                  fill
                  sizes="(min-width: 640px) 208px, 176px"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="absolute bottom-2 left-2 rounded-full bg-brand px-2 py-0.5 text-xs font-bold text-brand-foreground">
                  {formatPrice(item.price)} {CURRENCY}
                </span>
              </div>
              <div className="p-3">
                <p className="truncate text-sm font-semibold">{item.name}</p>
                <p className="text-xs text-muted-foreground">{category.title}</p>
              </div>
            </Card>
          </motion.button>
        ))}
      </div>
    </section>
  )
}

function CategorySection({
  category,
  onSelect,
}: {
  category: MenuCategory
  onSelect: (item: MenuItem, category: MenuCategory) => void
}) {
  return (
    <section id={category.id} className="scroll-mt-32 pt-10">
      <motion.div {...fadeUp}>
        <Card className="relative isolate h-36 justify-end bg-transparent gap-0 overflow-hidden border-0 py-0 ring-1 ring-white/10 sm:h-44">
          <Image
            src={category.image}
            alt={category.title}
            fill
            sizes="(min-width: 768px) 736px, 100vw"
            className="-z-10 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/60 to-black/10" />
          <div className="p-5">
            <div className="flex items-center gap-2">
              <span className="text-2xl" aria-hidden>{category.emoji}</span>
              <h2 className="font-heading text-3xl tracking-wide text-brand uppercase sm:text-4xl">
                {category.title}
              </h2>
            </div>
            <p className="mt-1 text-sm text-white/75">{category.tagline}</p>
          </div>
          <Badge className="absolute top-3 right-3 bg-black/50 text-white backdrop-blur">
            {category.items.length} items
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
  onSelect: (item: MenuItem, category: MenuCategory) => void
}) {
  return (
    <ul className="mt-2">
      {items.map((item, i) => (
        <motion.li
          key={item.name}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.35, delay: Math.min(i * 0.03, 0.25) }}
        >
          <button
            onClick={() => onSelect(item, category)}
            className="group flex w-full items-center gap-3 rounded-xl px-2 py-3 text-left transition-colors hover:bg-white/[0.04] active:bg-white/[0.07]"
          >
            {item.image && (
              <div className="relative size-14 shrink-0 overflow-hidden rounded-lg ring-1 ring-white/10">
                <Image src={item.image} alt="" fill sizes="56px" className="object-cover" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex items-end gap-2">
                <span className="flex min-w-0 items-center gap-1.5 font-semibold text-white group-hover:text-brand">
                  <span className="truncate">{item.name}</span>
                  {item.popular && <Flame className="size-3.5 shrink-0 text-brand" aria-label="Popular" />}
                  {item.fasting && <Leaf className="size-3.5 shrink-0 text-emerald-400" aria-label="Fasting" />}
                </span>
                <span className="dotted-leader mb-1.5 min-w-4 flex-1" aria-hidden />
                <span className="shrink-0 font-bold text-brand tabular-nums">
                  {formatPrice(item.price)}
                  <span className="ml-1 text-xs font-medium text-brand/70">{CURRENCY}</span>
                </span>
              </div>
              {item.description && (
                <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{item.description}</p>
              )}
            </div>
          </button>
          {i < items.length - 1 && <Separator className="bg-white/5" />}
        </motion.li>
      ))}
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
  if (!selected) return null
  const { item, category } = selected
  return (
    <Dialog open={open} onOpenChange={(o) => onOpenChange(o)}>
      <DialogContent className="gap-0 overflow-hidden border-0 bg-card p-0 ring-white/10 sm:max-w-md">
        <div className="relative aspect-[16/10]">
          <Image
            src={item.image ?? category.image}
            alt={item.name}
            fill
            sizes="(min-width: 640px) 448px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
        </div>
        <div className="space-y-3 p-5 pt-0">
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="outline" className="border-white/15">
              {category.emoji} {category.title}
            </Badge>
            {item.popular && (
              <Badge className="bg-brand text-brand-foreground">
                <Flame /> Popular
              </Badge>
            )}
            {item.fasting && (
              <Badge className="bg-emerald-500/15 text-emerald-300">
                <Leaf /> Fasting
              </Badge>
            )}
          </div>
          <DialogTitle className="font-heading text-3xl tracking-wide uppercase">
            {item.name}
          </DialogTitle>
          <DialogDescription>
            {item.description ?? category.tagline}
          </DialogDescription>
          <Separator className="bg-white/10" />
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Price</span>
            <span className="font-heading text-3xl text-brand">
              {formatPrice(item.price)} <span className="text-lg">{CURRENCY}</span>
            </span>
          </div>
          <p className="text-center text-xs text-muted-foreground">
            Please order with our staff — we’ll bring it fresh to your table.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function Footer() {
  return (
    <footer className="relative overflow-hidden pb-16 border-t border-white/5 bg-brand text-brand-foreground">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-12 text-center">
        <motion.div {...fadeUp}>
          <BurgerMark className="mx-auto h-14 w-20 text-brand-foreground" />
        </motion.div>
        <motion.p {...fadeUp} className="mt-3 font-heading text-5xl leading-none uppercase">
          Thank you
          <br />
          for coming
        </motion.p>
        <p lang="am" className="mt-3 font-amharic text-lg font-bold">
          ስለመጡ እናመሰግናለን!
        </p>
        <Separator className="my-6 w-24 bg-brand-foreground/20" />
        <p className="text-xs font-medium opacity-70">
          መባ በርገር · Meba Juice & Burger · Prices in Ethiopian Birr
        </p>
      </div>
    </footer>
  )
}
