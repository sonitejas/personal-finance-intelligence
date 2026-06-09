import { TransactionFilters } from './transaction-filters'
import { TransactionTable } from './transaction-table'

export function TransactionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Transactions
        </h1>

        <p className="text-muted-foreground">
          Review and manage your expenses.
        </p>
      </div>

      <TransactionFilters />

      <TransactionTable />
    </div>
  )
}