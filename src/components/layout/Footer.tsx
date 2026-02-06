import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

interface FooterProps {
  className?: string
}

export function Footer({ className }: FooterProps) {
  return (
    <footer
      className={cn(
        'border-t border-border bg-card-muted/50 py-12 md:py-16',
        className
      )}
    >
      <div className="container px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="text-xl font-semibold text-foreground">
              FlowBoard
            </Link>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              AI-assisted collaborative visualboard for teams to organize ideas,
              research, and workflows as connected flowchart nodes.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Product</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link to="/#features" className="hover:text-foreground">Features</Link>
              </li>
              <li>
                <Link to="/#pricing" className="hover:text-foreground">Pricing</Link>
              </li>
              <li>
                <Link to="/templates" className="hover:text-foreground">Templates</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-foreground">About</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Legal</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link to="/terms" className="hover:text-foreground">Terms of Service</Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-foreground">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/about#contact" className="hover:text-foreground">Contact</Link>
              </li>
              <li>
                <a href="/docs" className="hover:text-foreground">Docs</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} FlowBoard. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
