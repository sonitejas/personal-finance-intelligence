import { Upload } from 'lucide-react'

import { AppShell } from '@/components/layout/app-shell'
import { PageHeader } from '@/components/shared/page-header'
import { Card, CardContent } from '@/components/ui/card'

export default function UploadsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          title="Uploads"
          description="Import bank statements and transaction files. Coming soon."
        />

        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted">
              <Upload className="size-5 text-muted-foreground" />
            </div>
            <h3 className="text-base font-medium">File imports are on the way</h3>
            <p className="mt-1 max-w-md text-sm text-muted-foreground">
              PDF and CSV statement imports will be available after the transaction
              backend is connected.
            </p>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}
