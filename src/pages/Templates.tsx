import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { AnimatedPage } from '@/components/AnimatedPage'
import { LayoutTemplate, Search } from 'lucide-react'

const mockTemplates = [
  { id: '1', name: 'Product roadmap', description: 'Goals, initiatives, and milestones', category: 'Product' },
  { id: '2', name: 'Research synthesis', description: 'Findings, sources, and conclusions', category: 'Research' },
  { id: '3', name: 'Sprint planning', description: 'Stories, tasks, and dependencies', category: 'Engineering' },
]

export default function Templates() {
  const [search, setSearch] = useState('')

  return (
    <AnimatedPage className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          Templates
        </h1>
        <p className="text-muted-foreground">
          Start from a template or blank board.
        </p>
      </div>
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search templates..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {mockTemplates.map((t) => (
          <Card key={t.id} className="transition-all duration-300 hover:shadow-md">
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <LayoutTemplate className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">{t.name}</CardTitle>
              <CardDescription>{t.description}</CardDescription>
              <p className="text-xs text-muted-foreground">{t.category}</p>
            </CardHeader>
            <CardContent>
              <Button variant="outline" size="sm" className="w-full">
                Preview
              </Button>
              <Button size="sm" className="mt-2 w-full">
                Use template
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </AnimatedPage>
  )
}
