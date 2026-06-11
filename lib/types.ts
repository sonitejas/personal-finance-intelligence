export type CategoryType = 'income' | 'expense'

export type TransactionType = 'income' | 'expense'

export type TransactionSource = 'manual' | 'gmail' | 'pdf' | 'csv'

export interface Category {
  id: string
  name: string
  type: CategoryType
  icon?: string
  color?: string
  isSystem: boolean
}

export interface Transaction {
  id: string
  amount: number
  type: TransactionType
  categoryId: string
  description: string
  transactionDate: string
  source: TransactionSource
  notes?: string
  deletedAt?: string | null
}

export type CategoryFormValues = Pick<Category, 'name' | 'type' | 'icon' | 'color'>

export type TransactionFormValues = {
  amount: number
  type: TransactionType
  categoryId: string
  description: string
  transactionDate: string
  source: TransactionSource
  notes?: string
}
