import { Input } from '@/components/ui/input'

export function TransactionFilters() {
  return (
    <div className="flex flex-col gap-4 rounded-xl border bg-card p-4 lg:flex-row lg:items-center">
      <Input placeholder="Search merchant..." />

      <Input type="month" />
    </div>
  )
}