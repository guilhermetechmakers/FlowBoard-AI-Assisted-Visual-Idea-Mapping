import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AnimatedPage } from '@/components/AnimatedPage'
import { FileUp, FileDown, FileJson, FileSpreadsheet, Image, FileText } from 'lucide-react'

export default function ImportExport() {
  return (
    <AnimatedPage className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          Import / Export
        </h1>
        <p className="text-muted-foreground">
          Import data from CSV or JSON. Export boards as PNG, PDF, CSV, or JSON.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileUp className="h-5 w-5" />
              Import
            </CardTitle>
            <CardDescription>
              Upload CSV or JSON. Map columns to node fields and validate before importing.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border-2 border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
              Drag and drop files here or click to browse.
            </div>
            <Button variant="outline" className="w-full" disabled>
              Select file
            </Button>
            <p className="text-xs text-muted-foreground">
              Supported: CSV, JSON. Column mapping and validation available after upload.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileDown className="h-5 w-5" />
              Export
            </CardTitle>
            <CardDescription>
              Export selected area or full board as PNG, PDF, CSV, or JSON.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start gap-2" disabled>
              <Image className="h-4 w-4" />
              Export as PNG
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2" disabled>
              <FileText className="h-4 w-4" />
              Export as PDF
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2" disabled>
              <FileSpreadsheet className="h-4 w-4" />
              Export as CSV
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2" disabled>
              <FileJson className="h-4 w-4" />
              Export as JSON
            </Button>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Import / Export history</CardTitle>
          <CardDescription>Recent imports and downloads</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No history yet.</p>
        </CardContent>
      </Card>
    </AnimatedPage>
  )
}
