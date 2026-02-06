import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/layout/Navbar'
import { AnimatedPage } from '@/components/AnimatedPage'
import { Search, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isAuthenticated={false} />
      <main className="flex-1 flex items-center justify-center px-4">
        <AnimatedPage className="text-center">
          <h1 className="text-6xl font-semibold text-foreground">404</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Page not found. The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to="/">
              <Button className="gap-2">
                <Home className="h-4 w-4" />
                Go home
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="outline" className="gap-2">
                <Search className="h-4 w-4" />
                Dashboard
              </Button>
            </Link>
          </div>
        </AnimatedPage>
      </main>
    </div>
  )
}
