"use client"

import { useState, useMemo, useRef, useEffect } from "react"
import { Search, Tag, FlaskConical, ChevronRight, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { products, categories, type Product } from "@/lib/dummy-data"

const activeProducts = products.filter((p) => p.isActive)

export function ProductsSection() {
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [searchFocused, setSearchFocused] = useState(false)

  const searchWrapperRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  const filtered = useMemo(() => {
    return activeProducts
      .filter((p) => {
        const matchesSearch =
          !search ||
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.casNumber?.toLowerCase().includes(search.toLowerCase()) ||
          p.category.toLowerCase().includes(search.toLowerCase())
        const matchesCategory = !activeCategory || p.category === activeCategory
        return matchesSearch && matchesCategory
      })
      .sort((a, b) => a.sortOrder - b.sortOrder)
  }, [search, activeCategory])

  // Suggestions shown in the dropdown while typing
  const suggestions = useMemo(() => {
    if (!search.trim()) return []
    return activeProducts
      .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
      .slice(0, 6)
  }, [search])

  // Close dropdown when clicking outside the search wrapper
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(e.target as Node)) {
        setSearchFocused(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // On mobile, scroll to the grid when category changes so the user sees the results
  function selectCategory(name: string | null) {
    setActiveCategory(name)
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setTimeout(() => {
        gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
      }, 150)
    }
  }

  // When user picks a suggestion: set search, close dropdown, scroll to grid on mobile
  function pickSuggestion(name: string) {
    setSearch(name)
    setSearchFocused(false)
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setTimeout(() => {
        gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
      }, 150)
    }
  }

  const isFiltering = !!search || !!activeCategory

  return (
    <section id="products" className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <span className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-primary">
            <FlaskConical className="size-4" />
            Our Catalog
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Product Range
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-pretty text-muted-foreground">
            Industrial chemicals for power plants, water treatment, ash handling, and more.
          </p>
        </div>

        {/* Search + Filter Bar */}
        <div className="mb-4 flex flex-col gap-4">
          {/* Search with autocomplete dropdown */}
          <div className="relative" ref={searchWrapperRef}>
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              className="h-11 pl-10 text-base"
            />
            {search && (
              <button
                onClick={() => { setSearch(""); setSearchFocused(false) }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="size-4" />
              </button>
            )}

            {/* Autocomplete dropdown */}
            {searchFocused && search.trim() && (
              <div className="absolute left-0 right-0 top-full z-20 mt-1 overflow-hidden rounded-xl border bg-card shadow-lg">
                {suggestions.length > 0 ? (
                  <>
                    {suggestions.map((p) => (
                      <button
                        key={p.id}
                        onMouseDown={(e) => { e.preventDefault(); pickSuggestion(p.name) }}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-secondary"
                      >
                        <FlaskConical className="size-3.5 shrink-0 text-muted-foreground" />
                        <span className="flex-1 text-sm font-medium text-foreground">{p.name}</span>
                        <span className="text-xs text-muted-foreground">{p.category}</span>
                      </button>
                    ))}
                    {activeProducts.filter((p) =>
                      p.name.toLowerCase().includes(search.toLowerCase())
                    ).length > 6 && (
                      <p className="border-t px-4 py-2 text-xs text-muted-foreground">
                        + more results below
                      </p>
                    )}
                  </>
                ) : (
                  <p className="px-4 py-3 text-sm text-muted-foreground">
                    No products match &quot;{search}&quot;
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => selectCategory(null)}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                !activeCategory
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              All ({activeProducts.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => selectCategory(activeCategory === cat.name ? null : cat.name)}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  activeCategory === cat.name
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {cat.name} ({cat.productCount})
              </button>
            ))}
          </div>
        </div>

        {/* Results count — visible feedback that filter is active */}
        {isFiltering && (
          <div className="mb-4 flex items-center justify-between gap-2 rounded-lg border border-primary/15 bg-primary/5 px-4 py-2.5">
            <p className="text-sm text-muted-foreground">
              {filtered.length === 0 ? (
                "No products match your search"
              ) : (
                <>
                  Showing{" "}
                  <span className="font-semibold text-foreground">{filtered.length}</span>
                  {" "}of{" "}
                  <span className="font-semibold text-foreground">{activeProducts.length}</span>
                  {" "}products
                </>
              )}
            </p>
            <button
              onClick={() => { setSearch(""); setActiveCategory(null) }}
              className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              <X className="size-3" />
              Clear
            </button>
          </div>
        )}

        {/* Product Grid */}
        <div ref={gridRef}>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-card py-16 text-center">
              <FlaskConical className="mb-3 size-10 text-muted-foreground/50" />
              <p className="text-lg font-medium text-foreground">No products found</p>
              <p className="mt-1 text-sm text-muted-foreground">Try adjusting your search or filters</p>
              <Button variant="outline" size="sm" className="mt-4" onClick={() => { setSearch(""); setActiveCategory(null) }}>
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((product) => (
                <button
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  className="group flex flex-col rounded-xl border bg-card p-5 text-left transition-all hover:border-primary/30 hover:shadow-md"
                >
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <h3 className="text-base font-semibold leading-snug text-foreground group-hover:text-primary">
                      {product.name}
                    </h3>
                    <ChevronRight className="mt-0.5 size-4 shrink-0 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                  </div>

                  {product.casNumber && (
                    <p className="mb-2 text-xs text-muted-foreground">
                      CAS: {product.casNumber}
                    </p>
                  )}

                  {product.description && (
                    <p className="mb-4 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {product.description}
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="secondary" className="text-xs">
                      <Tag className="mr-1 size-3" />
                      {product.category}
                    </Badge>
                    <span className="text-xs font-medium text-primary">Contact for rate</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Pricing disclaimer */}
        <div className="mt-6 rounded-lg border border-primary/15 bg-primary/5 px-5 py-4 text-center">
          <p className="text-sm text-muted-foreground">
            Rates depend on market conditions. Please confirm latest price via inquiry or WhatsApp.
          </p>
        </div>

        {/* Custom request note */}
        <p className="mt-4 text-center text-sm text-muted-foreground">
          If you are looking for a chemical not listed here, please send us an inquiry. We regularly fulfill custom and bulk industrial requirements.
        </p>
      </div>

      {/* Product Detail Dialog */}
      <Dialog open={!!selectedProduct} onOpenChange={(open) => !open && setSelectedProduct(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl">{selectedProduct?.name}</DialogTitle>
            <DialogDescription>Product Details</DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-4 pt-2">
            {selectedProduct?.description && (
              <p className="text-sm leading-relaxed text-muted-foreground">{selectedProduct.description}</p>
            )}

            <div className="grid grid-cols-2 gap-3 rounded-lg bg-secondary p-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Category</p>
                <p className="mt-0.5 text-sm font-medium text-foreground">{selectedProduct?.category}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Pricing</p>
                <p className="mt-0.5 text-sm font-semibold text-primary">Contact for rate</p>
              </div>
            </div>

            <p className="rounded-lg border border-primary/15 bg-primary/5 px-4 py-3 text-xs text-muted-foreground">
              Rates depend on market conditions. Please confirm latest price via inquiry or WhatsApp.
            </p>

            <Button
              className="w-full"
              onClick={() => {
                setSelectedProduct(null)
                setTimeout(() => {
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
                }, 300)
              }}
            >
              Request Quote for This Product
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
