'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

import { MOCK_CATEGORIES, MOCK_TRANSACTIONS } from '@/lib/mock-data'
import type {
  Category,
  CategoryFormValues,
  Transaction,
  TransactionFormValues,
} from '@/lib/types'

interface AppDataContextValue {
  categories: Category[]
  transactions: Transaction[]
  activeTransactions: Transaction[]
  createCategory: (values: CategoryFormValues) => Category
  updateCategory: (id: string, values: CategoryFormValues) => void
  deleteCategory: (id: string) => { success: boolean; error?: string }
  createTransaction: (values: TransactionFormValues) => Transaction
  updateTransaction: (id: string, values: TransactionFormValues) => void
  deleteTransaction: (id: string) => void
  getCategoryById: (id: string) => Category | undefined
  getTransactionCountForCategory: (categoryId: string) => number
}

const AppDataContext = createContext<AppDataContextValue | null>(null)

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState<Category[]>(MOCK_CATEGORIES)
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS)

  const activeTransactions = useMemo(
    () => transactions.filter((transaction) => !transaction.deletedAt),
    [transactions],
  )

  const getCategoryById = useCallback(
    (id: string) => categories.find((category) => category.id === id),
    [categories],
  )

  const getTransactionCountForCategory = useCallback(
    (categoryId: string) =>
      activeTransactions.filter((transaction) => transaction.categoryId === categoryId)
        .length,
    [activeTransactions],
  )

  const createCategory = useCallback((values: CategoryFormValues) => {
    const category: Category = {
      id: crypto.randomUUID(),
      name: values.name.trim(),
      type: values.type,
      icon: values.icon,
      color: values.color,
      isSystem: false,
    }

    setCategories((current) => [...current, category])
    return category
  }, [])

  const updateCategory = useCallback((id: string, values: CategoryFormValues) => {
    setCategories((current) =>
      current.map((category) =>
        category.id === id
          ? {
              ...category,
              name: values.name.trim(),
              type: values.type,
              icon: values.icon,
              color: values.color,
            }
          : category,
      ),
    )
  }, [])

  const deleteCategory = useCallback(
    (id: string) => {
      const category = categories.find((item) => item.id === id)

      if (!category) {
        return { success: false, error: 'Category not found.' }
      }

      if (category.isSystem) {
        return { success: false, error: 'System categories cannot be deleted.' }
      }

      const usageCount = getTransactionCountForCategory(id)

      if (usageCount > 0) {
        return {
          success: false,
          error: `This category is used by ${usageCount} transaction${usageCount === 1 ? '' : 's'}. Reassign them before deleting.`,
        }
      }

      setCategories((current) => current.filter((item) => item.id !== id))
      return { success: true }
    },
    [categories, getTransactionCountForCategory],
  )

  const createTransaction = useCallback((values: TransactionFormValues) => {
    const transaction: Transaction = {
      id: crypto.randomUUID(),
      amount: values.amount,
      type: values.type,
      categoryId: values.categoryId,
      description: values.description.trim(),
      transactionDate: values.transactionDate,
      source: values.source,
      notes: values.notes?.trim() || undefined,
    }

    setTransactions((current) => [transaction, ...current])
    return transaction
  }, [])

  const updateTransaction = useCallback((id: string, values: TransactionFormValues) => {
    setTransactions((current) =>
      current.map((transaction) =>
        transaction.id === id
          ? {
              ...transaction,
              amount: values.amount,
              type: values.type,
              categoryId: values.categoryId,
              description: values.description.trim(),
              transactionDate: values.transactionDate,
              source: values.source,
              notes: values.notes?.trim() || undefined,
            }
          : transaction,
      ),
    )
  }, [])

  const deleteTransaction = useCallback((id: string) => {
    setTransactions((current) =>
      current.map((transaction) =>
        transaction.id === id
          ? { ...transaction, deletedAt: new Date().toISOString() }
          : transaction,
      ),
    )
  }, [])

  const value = useMemo(
    () => ({
      categories,
      transactions,
      activeTransactions,
      createCategory,
      updateCategory,
      deleteCategory,
      createTransaction,
      updateTransaction,
      deleteTransaction,
      getCategoryById,
      getTransactionCountForCategory,
    }),
    [
      categories,
      transactions,
      activeTransactions,
      createCategory,
      updateCategory,
      deleteCategory,
      createTransaction,
      updateTransaction,
      deleteTransaction,
      getCategoryById,
      getTransactionCountForCategory,
    ],
  )

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
}

export function useAppData() {
  const context = useContext(AppDataContext)

  if (!context) {
    throw new Error('useAppData must be used within AppDataProvider')
  }

  return context
}
