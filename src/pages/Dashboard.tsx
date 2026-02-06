import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AnimatedPage } from '@/components/AnimatedPage'
import { Plus, FolderKanban, LayoutTemplate, FileUp, MessageSquare, Bot } from 'lucide-react'

const mockProjects = [
  { id: '1', name: 'Product roadmap Q1', lastActivity: '2 hours ago', collaborators: 3 },
  { id: '2', name: 'Research synthesis', lastActivity: 'Yesterday', collaborators: 2 },
]

const mockActivity = [
  { type: 'comment', text: 'Sarah commented on "Launch criteria"', time: '1h ago' },
  { type: 'ai', text: 'AI suggested 3 next steps for "User flow"', time: '2h ago' },
]

export default function Dashboard() {
  return (
    <AnimatedPage className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
            Dashboard
          </h1>
          <p className="text-muted-foreground">
            Your projects and recent activity.
          </p>
        </div>
        <div className="flex gap-2">
          <Link to="/dashboard/import">
            <Button variant="outline" size="sm" className="gap-2">
              <FileUp className="h-4 w-4" />
              Import
            </Button>
          </Link>
          <Link to="/dashboard/templates">
            <Button variant="outline" size="sm" className="gap-2">
              <LayoutTemplate className="h-4 w-4" />
              Templates
            </Button>
          </Link>
          <Link to="/board/new">
            <Button size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              New Board
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FolderKanban className="h-5 w-5" />
                Projects
              </CardTitle>
              <CardDescription>Your recent boards</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockProjects.map((p) => (
                  <Link key={p.id} to={`/board/${p.id}`}>
                    <div className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                          <FolderKanban className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{p.name}</p>
                          <p className="text-sm text-muted-foreground">
                            Last activity {p.lastActivity} · {p.collaborators} collaborators
                          </p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">Open</Button>
                    </div>
                  </Link>
                ))}
              </div>
              <Link to="/dashboard/projects" className="mt-4 block text-sm text-primary hover:underline">
                View all projects
              </Link>
            </CardContent>
          </Card>
        </div>
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Recent activity
              </CardTitle>
              <CardDescription>Comments and AI suggestions</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {mockActivity.map((a, i) => (
                  <li key={i} className="flex gap-3 text-sm">
                    {a.type === 'ai' ? (
                      <Bot className="h-4 w-4 shrink-0 text-primary" />
                    ) : (
                      <MessageSquare className="h-4 w-4 shrink-0 text-muted-foreground" />
                    )}
                    <div>
                      <p className="text-foreground">{a.text}</p>
                      <p className="text-muted-foreground">{a.time}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </AnimatedPage>
  )
}
