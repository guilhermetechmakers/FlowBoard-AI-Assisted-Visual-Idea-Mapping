import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { AnimatedPage } from '@/components/AnimatedPage'
import {
  Bot,
  LayoutGrid,
  Users,
  Plug,
  ArrowRight,
  Check,
  Quote,
} from 'lucide-react'

const features = [
  {
    icon: Bot,
    title: 'AI Agent',
    description:
      'Context-aware AI that summarizes, proposes next steps, detects gaps, and generates content for your boards.',
  },
  {
    icon: LayoutGrid,
    title: 'Visual Board',
    description:
      'Infinite canvas with nodes and edges. Organize ideas, research, and workflows as connected flowcharts.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description:
      'Real-time presence, cursors, comments, and assignments. Work together seamlessly.',
  },
  {
    icon: Plug,
    title: 'Integrations',
    description:
      'Connect Google Drive, Notion, Slack, and GitHub. Import and export CSV/JSON/PDF.',
  },
]

const plans = [
  {
    name: 'Free',
    price: '$0',
    description: 'For individuals and small teams',
    features: ['Up to 3 boards', '2 collaborators', 'Basic AI suggestions', 'Community support'],
  },
  {
    name: 'Pro',
    price: '$12',
    period: '/user/mo',
    description: 'For growing teams',
    features: ['Unlimited boards', 'Unlimited collaborators', 'Full AI agent', 'Priority support', 'Export PNG/PDF'],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For organizations',
    features: ['SSO/SAML', 'Audit logs', 'Dedicated support', 'Custom integrations', 'SLA'],
  },
]

const testimonials = [
  {
    quote: 'FlowBoard transformed how we map product ideas. The AI agent saves us hours every week.',
    author: 'Sarah Chen',
    role: 'Product Lead, TechCo',
  },
  {
    quote: 'Finally, a visual tool that scales with our research. Collaboration is seamless.',
    author: 'Marcus Webb',
    role: 'Research Director',
  },
]

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isAuthenticated={false} />
      <main className="flex-1">
        <section id="hero" className="relative overflow-hidden border-b border-border bg-gradient-to-b from-card-muted/50 to-background py-20 md:py-32">
          <div className="container px-4 md:px-6">
            <AnimatedPage className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl lg:text-6xl">
                AI-assisted visual idea mapping for teams
              </h1>
              <p className="mt-6 text-lg text-muted-foreground md:text-xl">
                Organize ideas, research, data, and workflows as connected flowchart nodes. 
                Each project includes a context-aware AI agent that summarizes, proposes next steps, and generates content.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link to="/signup">
                  <Button size="lg" className="gap-2 text-base">
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/login">
                  <Button size="lg" variant="outline" className="text-base">
                    Request Demo
                  </Button>
                </Link>
              </div>
            </AnimatedPage>
          </div>
        </section>

        <section id="features" className="py-20 md:py-28">
          <div className="container px-4 md:px-6">
            <AnimatedPage className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                Built for product teams, researchers, and enterprises
              </h2>
              <p className="mt-4 text-muted-foreground">
                Structure, clarity, and AI augmentation in one place.
              </p>
            </AnimatedPage>
            <div className="mx-auto mt-16 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => {
                const Icon = feature.icon
                return (
                  <AnimatedPage key={feature.title}>
                    <Card className="h-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                      <CardHeader>
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <CardTitle className="text-lg">{feature.title}</CardTitle>
                        <CardDescription>{feature.description}</CardDescription>
                      </CardHeader>
                    </Card>
                  </AnimatedPage>
                )
              })}
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card-muted/30 py-20 md:py-28">
          <div className="container px-4 md:px-6">
            <AnimatedPage className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                Live demo
              </h2>
              <p className="mt-4 text-muted-foreground">
                Explore a read-only sample board. Sign up to create your own.
              </p>
            </AnimatedPage>
            <AnimatedPage className="mx-auto mt-12 max-w-4xl">
              <div className="rounded-lg border border-border bg-card p-8 shadow-sm">
                <div className="aspect-video rounded-md bg-muted flex items-center justify-center text-muted-foreground">
                  Sample board viewer (embed placeholder)
                </div>
              </div>
            </AnimatedPage>
          </div>
        </section>

        <section id="pricing" className="py-20 md:py-28">
          <div className="container px-4 md:px-6">
            <AnimatedPage className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                Simple pricing
              </h2>
              <p className="mt-4 text-muted-foreground">
                Start free. Upgrade when you need more.
              </p>
            </AnimatedPage>
            <div className="mx-auto mt-16 grid max-w-4xl gap-8 md:grid-cols-3">
              {plans.map((plan) => (
                <AnimatedPage key={plan.name}>
                  <Card className="flex h-full flex-col transition-all duration-300 hover:shadow-md">
                    <CardHeader>
                      <CardTitle>{plan.name}</CardTitle>
                      <CardDescription>{plan.description}</CardDescription>
                      <div className="mt-4">
                        <span className="text-3xl font-semibold text-foreground">{plan.price}</span>
                        {plan.period && (
                          <span className="text-muted-foreground">{plan.period}</span>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <ul className="space-y-2">
                        {plan.features.map((f) => (
                          <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Check className="h-4 w-4 shrink-0 text-success" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                    <CardContent className="pt-0">
                      <Link to="/signup">
                        <Button variant={plan.name === 'Pro' ? 'default' : 'outline'} className="w-full">
                          Get started
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </AnimatedPage>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border py-20 md:py-28">
          <div className="container px-4 md:px-6">
            <AnimatedPage className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                Trusted by teams everywhere
              </h2>
            </AnimatedPage>
            <div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-2">
              {testimonials.map((t) => (
                <AnimatedPage key={t.author}>
                  <Card className="transition-all duration-300 hover:shadow-md">
                    <CardContent className="pt-6">
                      <Quote className="h-8 w-8 text-primary/40" />
                      <p className="mt-4 text-foreground">{t.quote}</p>
                      <p className="mt-4 text-sm font-medium text-foreground">{t.author}</p>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                    </CardContent>
                  </Card>
                </AnimatedPage>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
