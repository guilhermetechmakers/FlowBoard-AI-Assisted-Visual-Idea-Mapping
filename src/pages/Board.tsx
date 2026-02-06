import { useParams, Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  MousePointer2,
  Move,
  Link2,
  Square,
  LayoutGrid,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  Minimize2,
  Grid3X3,
  Bot,
  Users,
  Share2,
  FileText,
  Image,
  ListTodo,
  Code,
  StickyNote,
} from 'lucide-react'

const nodeTypes = [
  { type: 'text', label: 'Text', icon: FileText },
  { type: 'research_link', label: 'Link', icon: Link2 },
  { type: 'file', label: 'File', icon: FileText },
  { type: 'image', label: 'Image', icon: Image },
  { type: 'task', label: 'Task', icon: ListTodo },
  { type: 'table', label: 'Table', icon: LayoutGrid },
  { type: 'code', label: 'Code', icon: Code },
  { type: 'note', label: 'Note', icon: StickyNote },
]

export default function Board() {
  const { id } = useParams<{ id: string }>()

  return (
    <div className="flex h-screen flex-col bg-background">
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-border bg-card px-4">
        <div className="flex items-center gap-2">
          <Link to="/dashboard">
            <Button variant="ghost" size="sm">← Dashboard</Button>
          </Link>
          <span className="text-sm font-medium text-muted-foreground">
            Board {id ?? 'new'}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" title="Select" aria-label="Select">
            <MousePointer2 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" title="Pan" aria-label="Pan">
            <Move className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" title="Connect" aria-label="Connect">
            <Link2 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" title="Add node" aria-label="Add node">
            <Square className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" title="Auto layout" aria-label="Auto layout">
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" title="Undo" aria-label="Undo">
            <Undo2 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" title="Redo" aria-label="Redo">
            <Redo2 className="h-4 w-4" />
          </Button>
          <div className="mx-2 h-6 w-px bg-border" />
          <Button variant="ghost" size="icon" title="Zoom in" aria-label="Zoom in">
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" title="Zoom out" aria-label="Zoom out">
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" title="Fit view" aria-label="Fit view">
            <Minimize2 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" title="Grid" aria-label="Toggle grid">
            <Grid3X3 className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" title="AI Agent" aria-label="AI Agent">
            <Bot className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" title="Collaborators" aria-label="Collaborators">
            <Users className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Share2 className="h-4 w-4" />
            Share
          </Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-56 shrink-0 border-r border-border bg-card p-2">
          <p className="mb-2 text-xs font-medium text-muted-foreground">Node types</p>
          <div className="space-y-1">
            {nodeTypes.map(({ type, label, icon: Icon }) => (
              <Button
                key={type}
                variant="ghost"
                size="sm"
                className="w-full justify-start gap-2"
              >
                <Icon className="h-4 w-4" />
                {label}
              </Button>
            ))}
          </div>
        </div>

        <div className="relative flex-1 bg-muted/30">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="rounded-lg border-2 border-dashed border-border bg-card p-12 text-center text-muted-foreground">
              Canvas area — infinite zoomable surface with nodes and edges.
              <br />
              (Full canvas implementation would use a scene graph and viewport culling.)
            </div>
          </div>
        </div>

        <aside className="w-80 shrink-0 border-l border-border bg-card p-4">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-foreground">AI Agent</h3>
            <Button variant="ghost" size="icon" aria-label="Minimize">
              <Minimize2 className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Suggestions, action cards, and chat history appear here.
          </p>
          <div className="mt-4 space-y-2">
            <Card className="p-3">
              <p className="text-sm font-medium text-foreground">Suggest next steps</p>
              <p className="text-xs text-muted-foreground">Based on current nodes</p>
              <Button size="sm" variant="outline" className="mt-2 w-full">Apply</Button>
            </Card>
          </div>
        </aside>
      </div>

      <footer className="flex h-10 shrink-0 items-center justify-between border-t border-border bg-card px-4 text-sm text-muted-foreground">
        <span>Version history · Branch controls</span>
        <span>Collaborators: 0 online</span>
      </footer>
    </div>
  )
}
