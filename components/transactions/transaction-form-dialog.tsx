'use client'

import { useEffect, useMemo } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import type { Transaction, TransactionFormValues } from '@/lib/types'
import { useAppData } from '@/components/providers/app-data-provider'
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
import { Textarea } from '@/components/ui/textarea'

const transactionSchema = z.object({
  amount: z
    .number({ error: 'Amount is required' })
    .refine((value) => !Number.isNaN(value), 'Amount is required')
    .refine((value) => value > 0, 'Amount must be greater than zero'),
  type: z.enum(['income', 'expense']),
  categoryId: z.string().min(1, 'Category is required'),
  description: z
    .string()
    .trim()
    .min(1, 'Description is required')
    .max(200, 'Description is too long'),
  transactionDate: z.string().min(1, 'Date is required'),
  source: z.enum(['manual', 'gmail', 'pdf', 'csv']),
  notes: z.string().max(500, 'Notes are too long').optional(),
})

interface TransactionFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  transaction?: Transaction
  onSubmit: (values: TransactionFormValues) => void
}

export function TransactionFormDialog({
  open,
  onOpenChange,
  transaction,
  onSubmit,
}: TransactionFormDialogProps) {
  const { categories } = useAppData()
  const isEditing = Boolean(transaction)

  const form = useForm<TransactionFormValues>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      amount: 0,
      type: 'expense',
      categoryId: '',
      description: '',
      transactionDate: new Date().toISOString().slice(0, 10),
      source: 'manual',
      notes: '',
    },
  })
  const selectedType = useWatch({
    control: form.control,
    name: 'type',
  })
  const selectedCategoryId = useWatch({
    control: form.control,
    name: 'categoryId',
  })
  const selectedSource = useWatch({
    control: form.control,
    name: 'source',
  })

  const availableCategories = useMemo(
    () => categories.filter((category) => category.type === selectedType),
    [categories, selectedType],
  )

  useEffect(() => {
    if (open) {
      form.reset({
        amount: transaction?.amount ?? 0,
        type: transaction?.type ?? 'expense',
        categoryId: transaction?.categoryId ?? '',
        description: transaction?.description ?? '',
        transactionDate:
          transaction?.transactionDate ?? new Date().toISOString().slice(0, 10),
        source: transaction?.source ?? 'manual',
        notes: transaction?.notes ?? '',
      })
    }
  }, [open, transaction, form])

  useEffect(() => {
    const currentCategoryId = form.getValues('categoryId')
    const categoryStillValid = availableCategories.some(
      (category) => category.id === currentCategoryId,
    )

    if (!categoryStillValid) {
      form.setValue('categoryId', availableCategories[0]?.id ?? '')
    }
  }, [availableCategories, form])

  const handleSubmit = form.handleSubmit((values) => {
    onSubmit(values)
    onOpenChange(false)
  })

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? 'Edit transaction' : 'Add transaction'}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Update the transaction details below.'
              : 'Record a new income or expense manually.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="transaction-type">Type</Label>
              <Select
                value={selectedType}
                onValueChange={(value) => {
                  if (!value) return
                  form.setValue('type', value as TransactionFormValues['type'], {
                    shouldValidate: true,
                  })
                }}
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
              <Label htmlFor="transaction-amount">Amount (₹)</Label>
              <Input
                id="transaction-amount"
                type="number"
                min="0"
                step="0.01"
                aria-invalid={Boolean(form.formState.errors.amount)}
                {...form.register('amount', { valueAsNumber: true })}
              />
              {form.formState.errors.amount ? (
                <p className="text-xs text-destructive">
                  {form.formState.errors.amount.message}
                </p>
              ) : null}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Category</Label>
            <Select
              value={selectedCategoryId}
              onValueChange={(value) => {
                if (!value) return
                form.setValue('categoryId', value, { shouldValidate: true })
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {availableCategories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {form.formState.errors.categoryId ? (
              <p className="text-xs text-destructive">
                {form.formState.errors.categoryId.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="transaction-description">Description</Label>
            <Input
              id="transaction-description"
              placeholder="e.g. Swiggy order"
              aria-invalid={Boolean(form.formState.errors.description)}
              {...form.register('description')}
            />
            {form.formState.errors.description ? (
              <p className="text-xs text-destructive">
                {form.formState.errors.description.message}
              </p>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="transaction-date">Date</Label>
              <Input
                id="transaction-date"
                type="date"
                aria-invalid={Boolean(form.formState.errors.transactionDate)}
                {...form.register('transactionDate')}
              />
              {form.formState.errors.transactionDate ? (
                <p className="text-xs text-destructive">
                  {form.formState.errors.transactionDate.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label>Source</Label>
              <Select
                value={selectedSource}
                onValueChange={(value) => {
                  if (!value) return
                  form.setValue('source', value as TransactionFormValues['source'], {
                    shouldValidate: true,
                  })
                }}
                disabled={isEditing}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="manual">Manual</SelectItem>
                  <SelectItem value="gmail">Gmail</SelectItem>
                  <SelectItem value="pdf">PDF</SelectItem>
                  <SelectItem value="csv">CSV</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="transaction-notes">Notes (optional)</Label>
            <Textarea
              id="transaction-notes"
              placeholder="Add any extra context..."
              rows={3}
              {...form.register('notes')}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {isEditing ? 'Save changes' : 'Add transaction'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
