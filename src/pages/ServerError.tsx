import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/layout/Navbar'
import { AnimatedPage } from '@/components/AnimatedPage'
import { RefreshCw, HelpCircle } from 'lucide-react'

export default function ServerError() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isAuthenticated={false} />
      <main className="flex-1 flex items-center justify-center px-4">
        <AnimatedPage className="text-center">
          <h1 className="text-6xl font-semibold text-foreground">500</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Something went wrong on our end. We&apos;re sorry for the inconvenience.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button className="gap-2" onClick={() => window.location.reload()}>
              <RefreshCw className="h-4 w-4" />
              Retry
            </Button>
            <Link to="/about#contact">
              <Button variant="outline" className="gap-2">
                <HelpCircle className="h-4 w-4" />
                Contact support
              </Button>
            </Link>
          </div>
        </AnimatedPage>
      </main>
    </div>
  )
}
