'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Filter, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState, useTransition } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import type { ProductFacet, ProductSort } from '@/server/services/catalog-service';

const sortOptions: { value: ProductSort; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'popularity', label: 'Popularity' },
  { value: 'newest', label: 'Newest' },
  { value: 'rating', label: 'Rating' }
];

type ProductCatalogFiltersProps = {
  categories: ProductFacet[];
  suggestions: string[];
  total: number;
  currentQuery: {
    q?: string;
    categories?: string[];
    minPrice?: number;
    maxPrice?: number;
    minRating?: number;
    availability?: 'all' | 'in-stock';
    sort?: ProductSort;
  };
};

function joinQuerySet(values: Set<string>) {
  return Array.from(values).join(',');
}

function useDebouncedValue<T>(value: T, delay: number) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedValue(value), delay);
    return () => window.clearTimeout(timer);
  }, [delay, value]);

  return debouncedValue;
}

export function ProductCatalogFilters({ categories, suggestions, total, currentQuery }: ProductCatalogFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(currentQuery.q ?? '');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const selectedCategories = useMemo(() => new Set(currentQuery.categories ?? []), [currentQuery.categories]);
  const activeMinRating = currentQuery.minRating ?? 0;
  const activeAvailability = currentQuery.availability ?? 'all';
  const activeSort = currentQuery.sort ?? 'featured';
  const minPrice = currentQuery.minPrice ?? 0;
  const maxPrice = currentQuery.maxPrice ?? 30000;
  const debouncedSearch = useDebouncedValue(searchValue, 300);

  const replaceQuery = (nextPartial: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString());

    for (const [key, value] of Object.entries(nextPartial)) {
      if (value === undefined || value === '') {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    }

    startTransition(() => {
      router.replace(params.toString() ? `${pathname}?${params.toString()}` : pathname, { scroll: false });
    });
  };

  useEffect(() => {
    replaceQuery({ q: debouncedSearch?.trim() ? debouncedSearch.trim() : undefined });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  const visibleSuggestions = useMemo(() => {
    const normalized = searchValue.trim().toLowerCase();
    if (!normalized) {
      return suggestions.slice(0, 5);
    }

    return suggestions.filter((suggestion) => suggestion.toLowerCase().includes(normalized)).slice(0, 5);
  }, [searchValue, suggestions]);

  const toggleCategory = (category: string) => {
    const nextCategories = new Set(selectedCategories);

    if (nextCategories.has(category)) {
      nextCategories.delete(category);
    } else {
      nextCategories.add(category);
    }

    replaceQuery({ categories: joinQuerySet(nextCategories) || undefined });
  };

  const clearFilters = () => {
    startTransition(() => {
      router.replace(pathname, { scroll: false });
    });
    setSearchValue('');
  };

  const hasActiveFilters = Boolean(
    currentQuery.q || selectedCategories.size || minPrice > 0 || maxPrice < 30000 || activeMinRating > 0 || activeAvailability !== 'all' || activeSort !== 'featured'
  );

  const sharedControls = (
    <div className="space-y-6">
      <div className="space-y-3">
        <label className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Search</label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => window.setTimeout(() => setShowSuggestions(false), 120)}
            placeholder="Search products, categories, materials"
            className="pl-11 pr-10"
            aria-label="Search products"
          />
          {searchValue ? (
            <button
              type="button"
              onClick={() => setSearchValue('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}

          <AnimatePresence>
            {showSuggestions && visibleSuggestions.length > 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                className="absolute z-20 mt-2 w-full overflow-hidden rounded-3xl border border-border bg-card p-2 shadow-glow"
              >
                <p className="px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">Suggestions</p>
                <div className="space-y-1">
                  {visibleSuggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => setSearchValue(suggestion)}
                      className="flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground"
                    >
                      <Search className="h-4 w-4 text-muted-foreground" />
                      <span>{suggestion}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Categories</label>
          <span className="text-xs text-muted-foreground">Multi-select</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((facet) => {
            const isActive = selectedCategories.has(facet.value);

            return (
              <Button
                key={facet.value}
                type="button"
                variant={isActive ? 'default' : 'outline'}
                size="sm"
                onClick={() => toggleCategory(facet.value)}
                className="rounded-full"
              >
                {facet.label}
                <span className="ml-2 text-[11px] opacity-70">{facet.count}</span>
                {isActive ? <Check className="ml-2 h-3.5 w-3.5" /> : null}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Price range</label>
          <span className="text-xs text-muted-foreground">${minPrice / 100}-{maxPrice / 100}</span>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <Input type="number" min={0} step={50} value={minPrice / 100} onChange={(event) => replaceQuery({ minPrice: String(Number(event.target.value) * 100) })} placeholder="Min" />
          <Input type="number" min={0} step={50} value={maxPrice / 100} onChange={(event) => replaceQuery({ maxPrice: String(Number(event.target.value) * 100) })} placeholder="Max" />
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Rating</label>
        <div className="flex flex-wrap gap-2">
          {[0, 4, 4.5].map((rating) => {
            const isActive = activeMinRating === rating;

            return (
              <Button
                key={rating}
                type="button"
                variant={isActive ? 'default' : 'outline'}
                size="sm"
                className="rounded-full"
                onClick={() => replaceQuery({ minRating: rating === 0 ? undefined : String(rating) })}
              >
                {rating === 0 ? 'Any rating' : `${rating}+`}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Availability</label>
        <div className="flex flex-wrap gap-2">
          {[
            { value: 'all' as const, label: 'All items' },
            { value: 'in-stock' as const, label: 'In stock only' }
          ].map((option) => {
            const isActive = activeAvailability === option.value;

            return (
              <Button
                key={option.value}
                type="button"
                variant={isActive ? 'default' : 'outline'}
                size="sm"
                className="rounded-full"
                onClick={() => replaceQuery({ availability: option.value === 'all' ? undefined : option.value })}
              >
                {option.label}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Sort by</label>
        <div className="grid gap-2 sm:grid-cols-2">
          {sortOptions.map((option) => {
            const isActive = activeSort === option.value;

            return (
              <Button
                key={option.value}
                type="button"
                variant={isActive ? 'default' : 'outline'}
                size="sm"
                className="justify-between rounded-2xl"
                onClick={() => replaceQuery({ sort: option.value })}
              >
                {option.label}
                {isActive ? <Check className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5 opacity-40" />}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" variant="ghost" size="sm" onClick={clearFilters} disabled={!hasActiveFilters}>
          Reset filters
        </Button>
        <span className="text-xs text-muted-foreground">{isPending ? 'Updating results…' : `${total} products shown`}</span>
      </div>
    </div>
  );

  return (
    <>
      <div className="rounded-[2rem] border border-border bg-card/80 p-4 shadow-glow backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Search & filters</p>
            <p className="text-sm text-muted-foreground">{total} results</p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={() => setMobileOpen(true)}>
            <Filter className="mr-2 h-4 w-4" />
            Open
          </Button>
        </div>

        <div className="mt-4 rounded-3xl border border-border bg-background/70 p-4">{sharedControls}</div>
      </div>

      <div className="hidden rounded-[2rem] border border-border bg-card/80 p-6 shadow-glow backdrop-blur-xl lg:block">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Search & filters</p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight">Refine the catalog</h2>
          </div>
          <div className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{total} products</div>
        </div>

        {sharedControls}
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.button
              type="button"
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              aria-label="Close filters drawer"
            />
            <motion.aside
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 240, damping: 24 }}
              className="fixed inset-x-0 bottom-0 z-50 max-h-[88vh] overflow-y-auto rounded-t-[2rem] border border-border bg-background p-4 shadow-2xl lg:hidden"
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Mobile filters</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight">Filter products</h3>
                </div>
                <Button type="button" variant="ghost" size="icon" onClick={() => setMobileOpen(false)} aria-label="Close filters">
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {sharedControls}
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}