import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { AnimatedPage } from '@/components/AnimatedPage'
import { HelpCircle, BookOpen, Video, Mail } from 'lucide-react'

const faqs = [
  { q: 'How do I create my first board?', a: 'Sign up, then click "New Board" from the dashboard. Choose a template or start blank.' },
  { q: 'How does the AI agent work?', a: 'The AI analyzes your nodes and context to suggest next steps, summarize content, and generate links.' },
  { q: 'Can I invite collaborators?', a: 'Yes. Use the Share button on a board to invite by email. Roles and permissions are configurable.' },
]

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isAuthenticated={false} />
      <main className="flex-1 px-4 py-12 md:px-6">
        <AnimatedPage className="container mx-auto max-w-3xl space-y-16">
          <section>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              About & Help
            </h1>
            <p className="mt-4 text-muted-foreground">
              Documentation and support resources for FlowBoard.
            </p>
          </section>
          <section id="faq">
            <h2 className="flex items-center gap-2 text-2xl font-semibold text-foreground">
              <HelpCircle className="h-6 w-6" />
              FAQ
            </h2>
            <div className="mt-6 space-y-4">
              {faqs.map((faq) => (
                <Card key={faq.q}>
                  <CardHeader>
                    <CardTitle className="text-base">{faq.q}</CardTitle>
                    <CardDescription>{faq.a}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </section>
          <section>
            <h2 className="flex items-center gap-2 text-2xl font-semibold text-foreground">
              <BookOpen className="h-6 w-6" />
              Getting started
            </h2>
            <p className="mt-4 text-muted-foreground">
              Check our docs for guides and video tutorials.
            </p>
            <div className="mt-4 flex gap-2">
              <Button variant="outline" asChild>
                <a href="/docs">Docs</a>
              </Button>
              <Button variant="outline" className="gap-2" disabled>
                <Video className="h-4 w-4" />
                Video tutorials
              </Button>
            </div>
          </section>
          <section id="contact">
            <h2 className="flex items-center gap-2 text-2xl font-semibold text-foreground">
              <Mail className="h-6 w-6" />
              Contact support
            </h2>
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Send a message</CardTitle>
                <CardDescription>We&apos;ll get back to you as soon as we can.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="contact-email">Email</Label>
                  <Input id="contact-email" type="email" placeholder="you@example.com" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="contact-message">Message</Label>
                  <textarea
                    id="contact-message"
                    className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    placeholder="Your message..."
                  />
                </div>
                <Button disabled>Send</Button>
              </CardContent>
            </Card>
          </section>
        </AnimatedPage>
      </main>
      <Footer />
    </div>
  )
}
