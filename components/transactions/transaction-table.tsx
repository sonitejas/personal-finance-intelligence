'use client'

import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react'

import { CategoryBadge } from '@/components/category-badge'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatCurrency, formatDate, formatSource } from '@/lib/format'
import type { Category, Transaction } from '@/lib/types'
import { cn } from '@/lib/utils'

interface TransactionTableProps {
  transactions: Transaction[]
  getCategoryById: (id: string) => Category | undefined
  onEdit: (transaction: Transaction) => void
  onDelete: (transaction: Transaction) => void
}

export function TransactionTable({
  transactions,
  getCategoryById,
  onEdit,
  onDelete,
}: TransactionTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Source</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead className="w-12" />
          </TableRow>
        </TableHeader>

        <TableBody>
          {transactions.map((transaction) => {
            const category = getCategoryById(transaction.categoryId)

            return (
              <TableRow key={transaction.id}>
                <TableCell className="whitespace-nowrap text-muted-foreground">
                  {formatDate(transaction.transactionDate)}
                </TableCell>

                <TableCell className="max-w-[220px]">
                  <div className="space-y-0.5">
                    <p className="truncate font-medium">{transaction.description}</p>
                    {transaction.notes ? (
                      <p className="truncate text-xs text-muted-foreground">
                        {transaction.notes}
                      </p>
                    ) : null}
                  </div>
                </TableCell>

                <TableCell>
                  {category ? (
                    <CategoryBadge category={category} />
                  ) : (
                    <Badge variant="outline">Uncategorized</Badge>
                  )}
                </TableCell>

                <TableCell>
                  <Badge
                    variant={transaction.type === 'income' ? 'secondary' : 'outline'}
                    className={cn(
                      transaction.type === 'income' &&
                        'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
                    )}
                  >
                    {transaction.type === 'income' ? 'Income' : 'Expense'}
                  </Badge>
                </TableCell>

                <TableCell className="text-muted-foreground">
                  {formatSource(transaction.source)}
                </TableCell>

                <TableCell
                  className={cn(
                    'text-right font-medium tabular-nums',
                    transaction.type === 'income'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-foreground',
                  )}
                >
                  {transaction.type === 'income' ? '+' : '-'}
                  {formatCurrency(transaction.amount)}
                </TableCell>

                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          aria-label="Transaction actions"
                        />
                      }
                    >
                      <MoreHorizontal />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onEdit(transaction)}>
                        <Pencil />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        variant="destructive"
                        onClick={() => onDelete(transaction)}
                      >
                        <Trash2 />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
