'use client'

import { Search } from 'lucide-react'

import type { Category, TransactionType } from '@/lib/types'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export interface TransactionFilterState {
  search: string
  type: 'all' | TransactionType
  categoryId: string
  month: string
}

interface TransactionFiltersProps {
  filters: TransactionFilterState
  categories: Category[]
  onChange: (filters: TransactionFilterState) => void
}

export function TransactionFilters({
  filters,
  categories,
  onChange,
}: TransactionFiltersProps) {
  const updateFilter = <K extends keyof TransactionFilterState>(
    key: K,
    value: TransactionFilterState[K],
  ) => {
    onChange({ ...filters, [key]: value })
  }

  return (
    <div className="grid gap-4 rounded-xl border bg-card p-4 md:grid-cols-2 xl:grid-cols-4">
      <div className="space-y-2 md:col-span-2 xl:col-span-1">
        <Label htmlFor="transaction-search">Search</Label>
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="transaction-search"
            className="pl-8"
            placeholder="Search description..."
            value={filters.search}
            onChange={(event) => updateFilter('search', event.target.value)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Type</Label>
        <Select
          value={filters.type}
          onValueChange={(value) => {
            if (!value) return
            updateFilter('type', value as TransactionFilterState['type'])
          }}
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            <SelectItem value="income">Income</SelectItem>
            <SelectItem value="expense">Expense</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Category</Label>
        <Select
          value={filters.categoryId}
          onValueChange={(value) => {
            if (!value) return
            updateFilter('categoryId', value)
          }}
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="transaction-month">Month</Label>
        <Input
          id="transaction-month"
          type="month"
          value={filters.month}
          onChange={(event) => updateFilter('month', event.target.value)}
        />
      </div>
    </div>
  )
}
