'use client'

import { useMemo } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Receipt,
  Scale,
  Tags,
  Wallet,
} from 'lucide-react'

import { useAppData } from '@/components/providers/app-data-provider'
import { PageHeader } from '@/components/shared/page-header'
import { CategoryBadge } from '@/components/category-badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrency, formatDate } from '@/lib/format'

export function DashboardPage() {
  const { activeTransactions, categories, getCategoryById } = useAppData()

  const currentMonth = new Date().toISOString().slice(0, 7)

  const monthlyTransactions = useMemo(
    () =>
      activeTransactions.filter(
        (transaction) => transaction.transactionDate.slice(0, 7) === currentMonth,
      ),
    [activeTransactions, currentMonth],
  )

  const monthlyIncome = monthlyTransactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((total, transaction) => total + transaction.amount, 0)

  const monthlyExpenses = monthlyTransactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((total, transaction) => total + transaction.amount, 0)

  const netSavings = monthlyIncome - monthlyExpenses

  const recentTransactions = useMemo(
    () =>
      [...activeTransactions]
        .sort(
          (left, right) =>
            new Date(right.transactionDate).getTime() -
            new Date(left.transactionDate).getTime(),
        )
        .slice(0, 5),
    [activeTransactions],
  )

  const topExpenseCategories = useMemo(() => {
    const totals = new Map<string, number>()

    monthlyTransactions
      .filter((transaction) => transaction.type === 'expense')
      .forEach((transaction) => {
        totals.set(
          transaction.categoryId,
          (totals.get(transaction.categoryId) ?? 0) + transaction.amount,
        )
      })

    return [...totals.entries()]
      .map(([categoryId, amount]) => ({
        category: getCategoryById(categoryId),
        amount,
      }))
      .filter((item) => item.category)
      .sort((left, right) => right.amount - left.amount)
      .slice(0, 4)
  }, [monthlyTransactions, getCategoryById])

  const summaryCards = [
    {
      title: 'Monthly income',
      value: formatCurrency(monthlyIncome),
      description: 'Total income this month',
      icon: ArrowUpRight,
      tone: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      title: 'Monthly expenses',
      value: formatCurrency(monthlyExpenses),
      description: 'Total spending this month',
      icon: ArrowDownRight,
      tone: 'text-rose-600 dark:text-rose-400',
    },
    {
      title: 'Net savings',
      value: formatCurrency(netSavings),
      description: 'Income minus expenses',
      icon: Scale,
      tone: netSavings >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400',
    },
    {
      title: 'Transactions',
      value: String(activeTransactions.length),
      description: `${categories.length} categories configured`,
      icon: Receipt,
      tone: 'text-foreground',
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="A quick overview of your finances this month."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon

          return (
            <Card key={card.title}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {card.title}
                  </CardTitle>
                  <Icon className={`size-4 ${card.tone}`} />
                </div>
              </CardHeader>
              <CardContent>
                <p className={`text-2xl font-bold tabular-nums ${card.tone}`}>
                  {card.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {card.description}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wallet className="size-4" />
              Recent transactions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentTransactions.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No transactions yet. Add one from the Transactions page.
              </p>
            ) : (
              recentTransactions.map((transaction) => {
                const category = getCategoryById(transaction.categoryId)

                return (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between gap-4 border-b pb-4 last:border-0 last:pb-0"
                  >
                    <div className="min-w-0 space-y-1">
                      <p className="truncate font-medium">{transaction.description}</p>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          {formatDate(transaction.transactionDate)}
                        </span>
                        {category ? <CategoryBadge category={category} /> : null}
                      </div>
                    </div>
                    <p
                      className={
                        transaction.type === 'income'
                          ? 'shrink-0 font-medium text-emerald-600 tabular-nums dark:text-emerald-400'
                          : 'shrink-0 font-medium tabular-nums'
                      }
                    >
                      {transaction.type === 'income' ? '+' : '-'}
                      {formatCurrency(transaction.amount)}
                    </p>
                  </div>
                )
              })
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Tags className="size-4" />
              Top expense categories
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {topExpenseCategories.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No expense data for this month yet.
              </p>
            ) : (
              topExpenseCategories.map((item) => (
                <div
                  key={item.category!.id}
                  className="flex items-center justify-between gap-4"
                >
                  <CategoryBadge category={item.category!} />
                  <p className="font-medium tabular-nums">
                    {formatCurrency(item.amount)}
                  </p>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
