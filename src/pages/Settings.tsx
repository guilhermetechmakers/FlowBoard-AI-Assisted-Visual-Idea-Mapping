import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { AnimatedPage } from '@/components/AnimatedPage'
import { User, Building2, Bot, Plug, Bell } from 'lucide-react'

export default function Settings() {
  return (
    <AnimatedPage className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          Settings
        </h1>
        <p className="text-muted-foreground">
          Manage your profile, organization, AI, and integrations.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Profile
          </CardTitle>
          <CardDescription>Name, avatar, email, password, 2FA</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Display name</Label>
            <Input id="name" placeholder="Your name" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="you@example.com" />
          </div>
          <Button variant="outline" size="sm">Change password</Button>
          <Button variant="outline" size="sm">Two-factor authentication</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Organization
          </CardTitle>
          <CardDescription>Members, roles, SSO, billing</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" size="sm">Manage members</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5" />
            AI settings
          </CardTitle>
          <CardDescription>Model selection, credit usage, privacy toggles</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Use AI suggestions</Label>
            <Switch defaultChecked />
          </div>
          <p className="text-sm text-muted-foreground">AI credits used this month: 0</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plug className="h-5 w-5" />
            Integrations
          </CardTitle>
          <CardDescription>Google Drive, Notion, Slack, GitHub</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No integrations connected.</p>
          <Button variant="outline" size="sm" className="mt-2" disabled>Connect</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notifications
          </CardTitle>
          <CardDescription>Email, in-app, webhooks</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Email notifications</Label>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label>In-app notifications</Label>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>
    </AnimatedPage>
  )
}
