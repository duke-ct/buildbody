"use client"

import { SearchIcon, SlidersHorizontalIcon } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { ProductFilters as ProductFiltersType, Category } from "@/types"

interface ProductFiltersProps {
  categories: Pick<Category, "id" | "name">[]
  currentFilters: ProductFiltersType
  onFilterChange: (filters: ProductFiltersType) => void
}

const SORT_OPTIONS = [
  { value: "newest", label: "最新" },
  { value: "price_asc", label: "价格: 低到高" },
  { value: "price_desc", label: "价格: 高到低" },
  { value: "calories_asc", label: "热量: 低到高" },
  { value: "calories_desc", label: "热量: 高到低" },
]

export function ProductFilters({
  categories,
  currentFilters,
  onFilterChange,
}: ProductFiltersProps) {
  const updateFilter = (key: keyof ProductFiltersType, value: string) => {
    onFilterChange({ ...currentFilters, [key]: value })
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      {/* Search input */}
      <div className="relative flex-1 sm:max-w-xs">
        <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="搜索商品..."
          value={currentFilters.search}
          onChange={(e) => updateFilter("search", e.target.value)}
          className="pl-8"
        />
      </div>

      <div className="flex items-center gap-2">
        <SlidersHorizontalIcon className="size-4 shrink-0 text-muted-foreground" />

        {/* Category dropdown */}
        <Select
          value={currentFilters.category}
          onValueChange={(value) => updateFilter("category", value ?? "")}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="全部分类" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">全部分类</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={cat.name}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Sort dropdown */}
        <Select
          value={currentFilters.sort}
          onValueChange={(value) => updateFilter("sort", value ?? "")}
        >
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="排序方式" />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
