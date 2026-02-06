import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Navbar } from '@/components/layout/Navbar'
import { AnimatedPage } from '@/components/AnimatedPage'
import { CheckCircle, XCircle, Loader2 } from 'lucide-react'

export default function EmailVerification() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const [resending, setResending] = useState(false)
  const [resent, setResent] = useState(false)
  // In real app: verify token on mount and set status
  const [status, _setStatus] = useState<'success' | 'failure' | 'loading'>(() =>
    token ? 'success' : 'loading'
  )

  const handleResend = async () => {
    setResending(true)
    try {
      await new Promise((r) => setTimeout(r, 800))
      setResent(true)
    } finally {
      setResending(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isAuthenticated={false} />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <AnimatedPage className="w-full max-w-md">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Email verification</CardTitle>
              <CardDescription>
                We&apos;ve sent a verification link to your email.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-6">
              {status === 'loading' && (
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
              )}
              {status === 'success' && (
                <>
                  <CheckCircle className="h-12 w-12 text-success" />
                  <p className="text-center text-sm text-muted-foreground">
                    Your email has been verified. You can now access your account.
                  </p>
                  <Link to="/dashboard">
                    <Button>Continue to Dashboard</Button>
                  </Link>
                </>
              )}
              {status === 'failure' && (
                <>
                  <XCircle className="h-12 w-12 text-destructive" />
                  <p className="text-center text-sm text-muted-foreground">
                    Verification failed or the link has expired.
                  </p>
                  <Button onClick={handleResend} disabled={resending}>
                    {resending ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      'Resend verification email'
                    )}
                  </Button>
                </>
              )}
              {!token && status !== 'success' && (
                <>
                  <p className="text-center text-sm text-muted-foreground">
                    Didn&apos;t receive the email? Check spam or resend.
                  </p>
                  <Button variant="outline" onClick={handleResend} disabled={resending}>
                    {resending ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : resent ? (
                      'Sent!'
                    ) : (
                      'Resend verification'
                    )}
                  </Button>
                </>
              )}
              <Link to="/login" className="text-sm text-primary hover:underline">
                Back to log in
              </Link>
            </CardContent>
          </Card>
        </AnimatedPage>
      </main>
    </div>
  )
}
