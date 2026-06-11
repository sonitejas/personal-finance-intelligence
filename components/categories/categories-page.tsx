'use client'

import { useMemo, useState } from 'react'
import { MoreHorizontal, Pencil, Plus, Tag, Trash2 } from 'lucide-react'

import { useAppData } from '@/components/providers/app-data-provider'
import { PageHeader } from '@/components/shared/page-header'
import { EmptyState } from '@/components/shared/empty-state'
import { CategoryBadge } from '@/components/category-badge'
import { CategoryDeleteDialog } from '@/components/categories/category-delete-dialog'
import { CategoryFormDialog } from '@/components/categories/category-form-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { getCategoryIcon } from '@/lib/category-icons'
import type { Category, CategoryFormValues } from '@/lib/types'

type CategoryFilter = 'all' | 'income' | 'expense'

export function CategoriesPage() {
  const {
    categories,
    createCategory,
    updateCategory,
    deleteCategory,
    getTransactionCountForCategory,
  } = useAppData()

  const [filter, setFilter] = useState<CategoryFilter>('all')
  const [formOpen, setFormOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<Category | undefined>()
  const [deleteError, setDeleteError] = useState<string | undefined>()

  const filteredCategories = useMemo(() => {
    if (filter === 'all') {
      return categories
    }

    return categories.filter((category) => category.type === filter)
  }, [categories, filter])

  const openCreateDialog = () => {
    setSelectedCategory(undefined)
    setFormOpen(true)
  }

  const openEditDialog = (category: Category) => {
    setSelectedCategory(category)
    setFormOpen(true)
  }

  const openDeleteDialog = (category: Category) => {
    setSelectedCategory(category)
    setDeleteError(undefined)

    if (category.isSystem) {
      setDeleteError('System categories cannot be deleted.')
    } else {
      const usageCount = getTransactionCountForCategory(category.id)

      if (usageCount > 0) {
        setDeleteError(
          `This category is used by ${usageCount} transaction${usageCount === 1 ? '' : 's'}. Reassign them before deleting.`,
        )
      }
    }

    setDeleteOpen(true)
  }

  const handleFormSubmit = (values: CategoryFormValues) => {
    if (selectedCategory) {
      updateCategory(selectedCategory.id, values)
      return
    }

    createCategory(values)
  }

  const handleDeleteConfirm = () => {
    if (!selectedCategory) {
      return
    }

    const result = deleteCategory(selectedCategory.id)

    if (!result.success) {
      setDeleteError(result.error)
      return
    }

    setDeleteOpen(false)
    setSelectedCategory(undefined)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Categories"
        description="Organize your income and expenses with custom categories."
        action={
          <Button onClick={openCreateDialog}>
            <Plus data-icon="inline-start" />
            Add category
          </Button>
        }
      />

      <Tabs
        value={filter}
        onValueChange={(value) => {
          if (!value) return
          setFilter(value as CategoryFilter)
        }}
      >
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="income">Income</TabsTrigger>
          <TabsTrigger value="expense">Expense</TabsTrigger>
        </TabsList>

        <TabsContent value={filter} className="mt-4">
          {filteredCategories.length === 0 ? (
            <EmptyState
              icon={Tag}
              title="No categories yet"
              description="Create your first category to start organizing transactions."
              action={
                <Button onClick={openCreateDialog}>
                  <Plus data-icon="inline-start" />
                  Add category
                </Button>
              }
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredCategories.map((category) => {
                const Icon = getCategoryIcon(category.icon)
                const usageCount = getTransactionCountForCategory(category.id)

                return (
                  <Card key={category.id} className="ring-1 ring-foreground/10">
                    <CardContent className="flex items-start justify-between gap-4 pt-4">
                      <div className="flex items-start gap-3">
                        <div
                          className="flex size-10 shrink-0 items-center justify-center rounded-lg"
                          style={{
                            backgroundColor: category.color
                              ? `${category.color}20`
                              : undefined,
                            color: category.color,
                          }}
                        >
                          <Icon className="size-4" />
                        </div>

                        <div className="space-y-2">
                          <div className="space-y-1">
                            <p className="font-medium">{category.name}</p>
                            <div className="flex flex-wrap items-center gap-2">
                              <CategoryBadge category={category} />
                              {category.isSystem ? (
                                <Badge variant="secondary">System</Badge>
                              ) : (
                                <Badge variant="outline">Custom</Badge>
                              )}
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {usageCount} transaction{usageCount === 1 ? '' : 's'}
                          </p>
                        </div>
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button variant="ghost" size="icon-sm" aria-label="Category actions" />
                          }
                        >
                          <MoreHorizontal />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => openEditDialog(category)}>
                            <Pencil />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            variant="destructive"
                            disabled={category.isSystem}
                            onClick={() => openDeleteDialog(category)}
                          >
                            <Trash2 />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>

      <CategoryFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        category={selectedCategory}
        onSubmit={handleFormSubmit}
      />

      <CategoryDeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        category={selectedCategory}
        error={deleteError}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  )
}
