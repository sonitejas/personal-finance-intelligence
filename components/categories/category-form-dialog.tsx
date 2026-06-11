'use client'

import { useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import type { Category, CategoryFormValues } from '@/lib/types'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const CATEGORY_COLORS = [
  '#16a34a',
  '#059669',
  '#0d9488',
  '#2563eb',
  '#0284c7',
  '#9333ea',
  '#db2777',
  '#dc2626',
  '#ea580c',
  '#ca8a04',
]

const categorySchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(50, 'Name is too long'),
  type: z.enum(['income', 'expense']),
  color: z.string().optional(),
})

interface CategoryFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  category?: Category
  onSubmit: (values: CategoryFormValues) => void
}

export function CategoryFormDialog({
  open,
  onOpenChange,
  category,
  onSubmit,
}: CategoryFormDialogProps) {
  const isEditing = Boolean(category)

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: '',
      type: 'expense',
      color: CATEGORY_COLORS[0],
    },
  })
  const selectedType = useWatch({
    control: form.control,
    name: 'type',
  })
  const selectedColor = useWatch({
    control: form.control,
    name: 'color',
  })

  useEffect(() => {
    if (open) {
      form.reset({
        name: category?.name ?? '',
        type: category?.type ?? 'expense',
        color: category?.color ?? CATEGORY_COLORS[0],
      })
    }
  }, [open, category, form])

  const handleSubmit = form.handleSubmit((values) => {
    onSubmit(values)
    onOpenChange(false)
  })

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit category' : 'Add category'}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Update the category details below.'
              : 'Create a custom category for your transactions.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="category-name">Name</Label>
            <Input
              id="category-name"
              placeholder="e.g. Subscriptions"
              aria-invalid={Boolean(form.formState.errors.name)}
              {...form.register('name')}
            />
            {form.formState.errors.name ? (
              <p className="text-xs text-destructive">
                {form.formState.errors.name.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label>Type</Label>
            <Select
              value={selectedType}
              onValueChange={(value) => {
                if (!value) return
                form.setValue('type', value as CategoryFormValues['type'], {
                  shouldValidate: true,
                })
              }}
              disabled={category?.isSystem}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Color</Label>
            <div className="flex flex-wrap gap-2">
              {CATEGORY_COLORS.map((color) => {
                const isSelected = selectedColor === color

                return (
                  <button
                    key={color}
                    type="button"
                    aria-label={`Select color ${color}`}
                    className={cn(
                      'size-8 rounded-full ring-2 ring-offset-2 ring-offset-background transition-transform hover:scale-105',
                      isSelected ? 'ring-current' : 'ring-transparent',
                    )}
                    style={{
                      backgroundColor: color,
                      color,
                    }}
                    onClick={() => form.setValue('color', color)}
                  />
                )
              })}
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {isEditing ? 'Save changes' : 'Create category'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
