import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { AnimatedPage } from '@/components/AnimatedPage'

export default function Terms() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isAuthenticated={false} />
      <main className="flex-1 px-4 py-12 md:px-6">
        <AnimatedPage className="container mx-auto max-w-3xl prose prose-slate dark:prose-invert">
          <h1>Terms of Service</h1>
          <p className="lead text-muted-foreground">
            Last updated: {new Date().toLocaleDateString()}. By using FlowBoard you agree to these terms.
          </p>
          <h2>Acceptable use</h2>
          <p>
            You agree to use the service only for lawful purposes and not to abuse, harm, or interfere with others&apos; use.
          </p>
          <h2>Liability</h2>
          <p>
            FlowBoard is provided &quot;as is.&quot; We are not liable for indirect, incidental, or consequential damages to the extent permitted by law.
          </p>
          <h2>Versioning</h2>
          <p>
            We may update these terms. Continued use after changes constitutes acceptance. Archived versions are available on request.
          </p>
        </AnimatedPage>
      </main>
      <Footer />
    </div>
  )
}
