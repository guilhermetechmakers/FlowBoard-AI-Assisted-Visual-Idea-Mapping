import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { AnimatedPage } from '@/components/AnimatedPage'

export default function Checkout() {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly')

  return (
    <AnimatedPage className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          Checkout
        </h1>
        <p className="text-muted-foreground">
          Choose a plan and complete payment.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Plan</CardTitle>
          <CardDescription>Monthly or annual billing</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Button
              variant={billing === 'monthly' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setBilling('monthly')}
            >
              Monthly
            </Button>
            <Button
              variant={billing === 'annual' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setBilling('annual')}
            >
              Annual
            </Button>
          </div>
          <div className="rounded-lg border border-border p-4">
            <p className="font-medium text-foreground">
              Pro — ${billing === 'monthly' ? '12' : '120'}/{billing === 'monthly' ? 'mo' : 'yr'}
            </p>
            <p className="text-sm text-muted-foreground">
              {billing === 'annual' ? 'Billed annually. Save 17%.' : 'Billed monthly.'}
            </p>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Payment</CardTitle>
          <CardDescription>Card and billing address</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="card">Card number</Label>
            <Input id="card" placeholder="4242 4242 4242 4242" disabled />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="exp">Expiry</Label>
              <Input id="exp" placeholder="MM/YY" disabled />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="cvc">CVC</Label>
              <Input id="cvc" placeholder="123" disabled />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="coupon">Coupon (optional)</Label>
            <Input id="coupon" placeholder="COUPON" disabled />
          </div>
          <Button className="w-full" disabled>
            Confirm and pay
          </Button>
        </CardContent>
      </Card>
    </AnimatedPage>
  )
}
