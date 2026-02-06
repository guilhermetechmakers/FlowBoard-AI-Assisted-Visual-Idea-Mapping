import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { AnimatedPage } from '@/components/AnimatedPage'

export default function Privacy() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isAuthenticated={false} />
      <main className="flex-1 px-4 py-12 md:px-6">
        <AnimatedPage className="container mx-auto max-w-3xl prose prose-slate dark:prose-invert">
          <h1>Privacy Policy</h1>
          <p className="lead text-muted-foreground">
            Last updated: {new Date().toLocaleDateString()}. This policy describes how FlowBoard collects, uses, and protects your data.
          </p>
          <h2>Collection</h2>
          <p>
            We collect information you provide (account, profile, board content) and usage data (logs, analytics) to operate and improve the service.
          </p>
          <h2>Retention</h2>
          <p>
            We retain your data for as long as your account is active and as required for legal and operational purposes.
          </p>
          <h2>Your rights</h2>
          <p>
            You may access, correct, export, or delete your data through your account settings or by contacting us.
          </p>
          <h2>Data protection contact</h2>
          <p>
            For privacy inquiries: privacy@flowboard.example.com
          </p>
        </AnimatedPage>
      </main>
      <Footer />
    </div>
  )
}
