'use client'

import { useMemo, useState } from 'react'
import { Plus, Receipt } from 'lucide-react'

import { useAppData } from '@/components/providers/app-data-provider'
import { PageHeader } from '@/components/shared/page-header'
import { EmptyState } from '@/components/shared/empty-state'
import { TransactionDeleteDialog } from '@/components/transactions/transaction-delete-dialog'
import { TransactionFilters } from '@/components/transactions/transaction-filters'
import type { TransactionFilterState } from '@/components/transactions/transaction-filters'
import { TransactionFormDialog } from '@/components/transactions/transaction-form-dialog'
import { TransactionTable } from '@/components/transactions/transaction-table'
import { Button } from '@/components/ui/button'
import type { Transaction, TransactionFormValues } from '@/lib/types'

const PAGE_SIZE = 8

export function TransactionsPage() {
  const {
    activeTransactions,
    categories,
    createTransaction,
    updateTransaction,
    deleteTransaction,
    getCategoryById,
  } = useAppData()

  const [filters, setFilters] = useState<TransactionFilterState>({
    search: '',
    type: 'all',
    categoryId: 'all',
    month: '',
  })
  const [page, setPage] = useState(1)
  const [formOpen, setFormOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | undefined>()

  const filteredTransactions = useMemo(() => {
    return activeTransactions
      .filter((transaction) => {
        if (filters.search) {
          const query = filters.search.toLowerCase()
          const matchesDescription = transaction.description
            .toLowerCase()
            .includes(query)
          const matchesNotes = transaction.notes?.toLowerCase().includes(query)

          if (!matchesDescription && !matchesNotes) {
            return false
          }
        }

        if (filters.type !== 'all' && transaction.type !== filters.type) {
          return false
        }

        if (
          filters.categoryId !== 'all' &&
          transaction.categoryId !== filters.categoryId
        ) {
          return false
        }

        if (filters.month) {
          const transactionMonth = transaction.transactionDate.slice(0, 7)
          if (transactionMonth !== filters.month) {
            return false
          }
        }

        return true
      })
      .sort(
        (left, right) =>
          new Date(right.transactionDate).getTime() -
          new Date(left.transactionDate).getTime(),
      )
  }, [activeTransactions, filters])

  const totalPages = Math.max(1, Math.ceil(filteredTransactions.length / PAGE_SIZE))

  const paginatedTransactions = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE
    return filteredTransactions.slice(start, start + PAGE_SIZE)
  }, [filteredTransactions, page])

  const handleFiltersChange = (nextFilters: TransactionFilterState) => {
    setFilters(nextFilters)
    setPage(1)
  }

  const openCreateDialog = () => {
    setSelectedTransaction(undefined)
    setFormOpen(true)
  }

  const openEditDialog = (transaction: Transaction) => {
    setSelectedTransaction(transaction)
    setFormOpen(true)
  }

  const openDeleteDialog = (transaction: Transaction) => {
    setSelectedTransaction(transaction)
    setDeleteOpen(true)
  }

  const handleFormSubmit = (values: TransactionFormValues) => {
    if (selectedTransaction) {
      updateTransaction(selectedTransaction.id, values)
      return
    }

    createTransaction(values)
    setPage(1)
  }

  const handleDeleteConfirm = () => {
    if (!selectedTransaction) {
      return
    }

    deleteTransaction(selectedTransaction.id)
    setDeleteOpen(false)
    setSelectedTransaction(undefined)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Transactions"
        description="Review and manage your income and expenses."
        action={
          <Button onClick={openCreateDialog}>
            <Plus data-icon="inline-start" />
            Add transaction
          </Button>
        }
      />

      <TransactionFilters
        filters={filters}
        categories={categories}
        onChange={handleFiltersChange}
      />

      {filteredTransactions.length === 0 ? (
        <EmptyState
          icon={Receipt}
          title="No transactions found"
          description={
            activeTransactions.length === 0
              ? 'Add your first transaction to start tracking expenses.'
              : 'Try adjusting your filters to see more results.'
          }
          action={
            activeTransactions.length === 0 ? (
              <Button onClick={openCreateDialog}>
                <Plus data-icon="inline-start" />
                Add transaction
              </Button>
            ) : undefined
          }
        />
      ) : (
        <>
          <TransactionTable
            transactions={paginatedTransactions}
            getCategoryById={getCategoryById}
            onEdit={openEditDialog}
            onDelete={openDeleteDialog}
          />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {(page - 1) * PAGE_SIZE + 1}–
              {Math.min(page * PAGE_SIZE, filteredTransactions.length)} of{' '}
              {filteredTransactions.length}
            </p>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((current) => current - 1)}
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {page} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= totalPages}
                onClick={() => setPage((current) => current + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        </>
      )}

      <TransactionFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        transaction={selectedTransaction}
        onSubmit={handleFormSubmit}
      />

      <TransactionDeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        transaction={selectedTransaction}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  )
}
