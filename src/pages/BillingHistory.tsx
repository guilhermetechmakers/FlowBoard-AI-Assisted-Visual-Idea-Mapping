import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AnimatedPage } from '@/components/AnimatedPage'
import { Download } from 'lucide-react'

export default function BillingHistory() {
  return (
    <AnimatedPage className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          Billing & transactions
        </h1>
        <p className="text-muted-foreground">
          Transactions, AI credits usage, and invoice downloads.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Transactions</CardTitle>
          <CardDescription>Date, amount, status, invoice link</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No transactions yet.</p>
          <Button variant="outline" size="sm" className="mt-4 gap-2" disabled>
            <Download className="h-4 w-4" />
            Download CSV
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>AI credits usage</CardTitle>
          <CardDescription>Breakdown by period</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">0 credits used this month.</p>
        </CardContent>
      </Card>
    </AnimatedPage>
  )
}
