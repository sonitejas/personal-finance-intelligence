'use client'

import Link from 'next/link'
import { LayoutDashboard, Receipt, Upload, Tags } from 'lucide-react'

const items = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Transactions',
    href: '/transactions',
    icon: Receipt,
  },
  {
    label: 'Uploads',
    href: '/uploads',
    icon: Upload,
  },
  {
    label: 'Categories',
    href: '/categories',
    icon: Tags,
  },
]

export function AppSidebar() {
  return (
    <aside className="hidden w-64 border-r bg-card lg:block">
      <div className="border-b px-6 py-5">
        <h1 className="text-xl font-bold">Expense Tracker</h1>
      </div>

      <nav className="space-y-2 p-4">
        {items.map((item) => {
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted"
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}