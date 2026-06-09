'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import { CategoryBadge } from './category-badge'

const transactions = [
  {
    id: 1,
    merchant: 'Swiggy',
    amount: 450,
    category: 'Food',
    date: '2026-05-25',
  },
  {
    id: 2,
    merchant: 'Uber',
    amount: 220,
    category: 'Travel',
    date: '2026-05-24',
  },
  {
    id: 3,
    merchant: 'Groww',
    amount: 5000,
    category: 'Investment',
    date: '2026-05-23',
  },
]

const categories = [
  'Food',
  'Travel',
  'Investment',
  'Grocery',
]

export function TransactionTable() {
  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Merchant</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Edit</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {transactions.map((transaction) => (
            <TableRow key={transaction.id}>
              <TableCell>{transaction.date}</TableCell>

              <TableCell className="font-medium">
                {transaction.merchant}
              </TableCell>

              <TableCell>
                <CategoryBadge category={transaction.category} />
              </TableCell>

              <TableCell>
                ₹{transaction.amount.toLocaleString()}
              </TableCell>

              <TableCell>
                <Select defaultValue={transaction.category}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}