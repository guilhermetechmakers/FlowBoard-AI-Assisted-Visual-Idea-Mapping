# Modern Design Best Practices

## Philosophy

Create unique, memorable experiences while maintaining consistency through modern design principles. Every project should feel distinct yet professional, innovative yet intuitive.

---

## Landing Pages & Marketing Sites

### Hero Sections
**Go beyond static backgrounds:**
- Animated gradients with subtle movement
- Particle systems or geometric shapes floating
- Interactive canvas backgrounds (Three.js, WebGL)
- Video backgrounds with proper fallbacks
- Parallax scrolling effects
- Gradient mesh animations
- Morphing blob animations


### Layout Patterns
**Use modern grid systems:**
- Bento grids (asymmetric card layouts)
- Masonry layouts for varied content
- Feature sections with diagonal cuts or curves
- Overlapping elements with proper z-index
- Split-screen designs with scroll-triggered reveals

**Avoid:** Traditional 3-column equal grids

### Scroll Animations
**Engage users as they scroll:**
- Fade-in and slide-up animations for sections
- Scroll-triggered parallax effects
- Progress indicators for long pages
- Sticky elements that transform on scroll
- Horizontal scroll sections for portfolios
- Text reveal animations (word by word, letter by letter)
- Number counters animating into view

**Avoid:** Static pages with no scroll interaction

### Call-to-Action Areas
**Make CTAs impossible to miss:**
- Gradient buttons with hover effects
- Floating action buttons with micro-interactions
- Animated borders or glowing effects
- Scale/lift on hover
- Interactive elements that respond to mouse position
- Pulsing indicators for primary actions

---

## Dashboard Applications

### Layout Structure
**Always use collapsible side navigation:**
- Sidebar that can collapse to icons only
- Smooth transition animations between states
- Persistent navigation state (remember user preference)
- Mobile: drawer that slides in/out
- Desktop: sidebar with expand/collapse toggle
- Icons visible even when collapsed

**Structure:**
```
/dashboard (layout wrapper with sidebar)
  /dashboard/overview
  /dashboard/analytics
  /dashboard/settings
  /dashboard/users
  /dashboard/projects
```

All dashboard pages should be nested inside the dashboard layout, not separate routes.

### Data Tables
**Modern table design:**
- Sticky headers on scroll
- Row hover states with subtle elevation
- Sortable columns with clear indicators
- Pagination with items-per-page control
- Search/filter with instant feedback
- Selection checkboxes with bulk actions
- Responsive: cards on mobile, table on desktop
- Loading skeletons, not spinners
- Empty states with illustrations or helpful text

**Use modern table libraries:**
- TanStack Table (React Table v8)
- AG Grid for complex data
- Data Grid from MUI (if using MUI)

### Charts & Visualizations
**Use the latest charting libraries:**
- Recharts (for React, simple charts)
- Chart.js v4 (versatile, well-maintained)
- Apache ECharts (advanced, interactive)
- D3.js (custom, complex visualizations)
- Tremor (for dashboards, built on Recharts)

**Chart best practices:**
- Animated transitions when data changes
- Interactive tooltips with detailed info
- Responsive sizing
- Color scheme matching design system
- Legend placement that doesn't obstruct data
- Loading states while fetching data

### Dashboard Cards
**Metric cards should stand out:**
- Gradient backgrounds or colored accents
- Trend indicators (↑ ↓ with color coding)
- Sparkline charts for historical data
- Hover effects revealing more detail
- Icon representing the metric
- Comparison to previous period

---

## Color & Visual Design

### Color Palettes
**Create depth with gradients:**
- Primary gradient (not just solid primary color)
- Subtle background gradients
- Gradient text for headings
- Gradient borders on cards
- Elevated surfaces for depth

**Color usage:**
- 60-30-10 rule (dominant, secondary, accent)
- Consistent semantic colors (success, warning, error)
- Accessible contrast ratios (WCAG AA minimum)

### Typography
**Create hierarchy through contrast:**
- Large, bold headings (48-72px for heroes)
- Clear size differences between levels
- Variable font weights (300, 400, 600, 700)
- Letter spacing for small caps
- Line height 1.5-1.7 for body text
- Inter, Poppins, or DM Sans for modern feel

### Shadows & Depth
**Layer UI elements:**
- Multi-layer shadows for realistic depth
- Colored shadows matching element color
- Elevated states on hover
- Neumorphism for special elements (sparingly)

---

## Interactions & Micro-animations

### Button Interactions
**Every button should react:**
- Scale slightly on hover (1.02-1.05)
- Lift with shadow on hover
- Ripple effect on click
- Loading state with spinner or progress
- Disabled state clearly visible
- Success state with checkmark animation

### Card Interactions
**Make cards feel alive:**
- Lift on hover with increased shadow
- Subtle border glow on hover
- Tilt effect following mouse (3D transform)
- Smooth transitions (200-300ms)
- Click feedback for interactive cards

### Form Interactions
**Guide users through forms:**
- Input focus states with border color change
- Floating labels that animate up
- Real-time validation with inline messages
- Success checkmarks for valid inputs
- Error states with shake animation
- Password strength indicators
- Character count for text areas

### Page Transitions
**Smooth between views:**
- Fade + slide for page changes
- Skeleton loaders during data fetch
- Optimistic UI updates
- Stagger animations for lists
- Route transition animations

---

## Mobile Responsiveness

### Mobile-First Approach
**Design for mobile, enhance for desktop:**
- Touch targets minimum 44x44px
- Generous padding and spacing
- Sticky bottom navigation on mobile
- Collapsible sections for long content
- Swipeable cards and galleries
- Pull-to-refresh where appropriate

### Responsive Patterns
**Adapt layouts intelligently:**
- Hamburger menu → full nav bar
- Card grid → stack on mobile
- Sidebar → drawer
- Multi-column → single column
- Data tables → card list
- Hide/show elements based on viewport

---

## Loading & Empty States

### Loading States
**Never leave users wondering:**
- Skeleton screens matching content layout
- Progress bars for known durations
- Animated placeholders
- Spinners only for short waits (<3s)
- Stagger loading for multiple elements
- Shimmer effects on skeletons

### Empty States
**Make empty states helpful:**
- Illustrations or icons
- Helpful copy explaining why it's empty
- Clear CTA to add first item
- Examples or suggestions
- No "no data" text alone

---

## Unique Elements to Stand Out

### Distinctive Features
**Add personality:**
- Custom cursor effects on landing pages
- Animated page numbers or section indicators
- Unusual hover effects (magnification, distortion)
- Custom scrollbars
- Glassmorphism for overlays
- Animated SVG icons
- Typewriter effects for hero text
- Confetti or celebration animations for actions

### Interactive Elements
**Engage users:**
- Drag-and-drop interfaces
- Sliders and range controls
- Toggle switches with animations
- Progress steps with animations
- Expandable/collapsible sections
- Tabs with slide indicators
- Image comparison sliders
- Interactive demos or playgrounds

---

## Consistency Rules

### Maintain Consistency
**What should stay consistent:**
- Spacing scale (4px, 8px, 16px, 24px, 32px, 48px, 64px)
- Border radius values
- Animation timing (200ms, 300ms, 500ms)
- Color system (primary, secondary, accent, neutrals)
- Typography scale
- Icon style (outline vs filled)
- Button styles across the app
- Form element styles

### What Can Vary
**Project-specific customization:**
- Color palette (different colors, same system)
- Layout creativity (grids, asymmetry)
- Illustration style
- Animation personality
- Feature-specific interactions
- Hero section design
- Card styling variations
- Background patterns or textures

---

## Technical Excellence

### Performance
- Optimize images (WebP, lazy loading)
- Code splitting for faster loads
- Debounce search inputs
- Virtualize long lists
- Minimize re-renders
- Use proper memoization

### Accessibility
- Keyboard navigation throughout
- ARIA labels where needed
- Focus indicators visible
- Screen reader friendly
- Sufficient color contrast
- Respect reduced motion preferences

---

## Key Principles

1. **Be Bold** - Don't be afraid to try unique layouts and interactions
2. **Be Consistent** - Use the same patterns for similar functions
3. **Be Responsive** - Design works beautifully on all devices
4. **Be Fast** - Animations are smooth, loading is quick
5. **Be Accessible** - Everyone can use what you build
6. **Be Modern** - Use current design trends and technologies
7. **Be Unique** - Each project should have its own personality
8. **Be Intuitive** - Users shouldn't need instructions


---

# Project-Specific Customizations

**IMPORTANT: This section contains the specific design requirements for THIS project. The guidelines above are universal best practices - these customizations below take precedence for project-specific decisions.**

## User Design Requirements

# FlowBoard — Development Blueprint

FlowBoard is an AI-assisted collaborative visualboard for teams to organize ideas, research, data, and workflows as connected flowchart nodes. Each project includes a context-aware AI agent that summarizes, proposes next steps, detects gaps, and generates content. The product targets product teams, researchers, designers, startups, and enterprises requiring structured visual mapping, strong collaboration, and AI augmentation.

## 1. Pages (UI Screens)

- Landing Page
  - Purpose: Public marketing, conversion, and demo access.
  - Key sections/components:
    - Hero (headline, subheading, primary CTA "Get Started", secondary CTA "Request Demo")
    - Feature highlights cards (AI agent, visualboard, collaboration, integrations)
    - Live demo embed (read-only sample board viewer)
    - Pricing teaser (tier comparison + CTA)
    - Customer logos & testimonials carousel
    - Footer (Terms, Privacy, Docs, Contact)

- Login / Signup Page
  - Purpose: Authenticate users and register organizations.
  - Key sections/components:
    - Email/password form (email, password, remember me, submit)
    - Social/SSO buttons (Google, Microsoft, SAML/OIDC)
    - Toggle to signup (name, org)
    - Password reset link
    - Legal checkbox (terms & privacy)

- Password Reset Page
  - Purpose: Secure password recovery.
  - Key sections/components:
    - Email input to request reset
    - Tokenized reset form (new password, confirm)
    - Strength meter and validation
    - Success/failure messaging

- Email Verification Page
  - Purpose: Confirm account email.
  - Key sections/components:
    - Verification status (success/failure)
    - Resend verification button
    - Continue CTA to dashboard

- Dashboard
  - Purpose: User home for projects, activity, and quick actions.
  - Key sections/components:
    - Top nav (search, create project, notifications, profile)
    - Project grid/list (thumbnail, last activity, collaborators)
    - Recent activity feed (comments, AI suggestions)
    - Quick actions panel (New Board, Import, Templates)
    - Organization switcher

- Board (Visual Canvas)
  - Purpose: Main collaboration space—infinite canvas for nodes & edges.
  - Key sections/components:
    - Toolbar (select, pan, connect, create node, auto-layout, undo/redo, zoom)
    - Canvas area (infinite zoomable surface with nodes/edges)
    - Minimap, grid toggle
    - Node types palette (text, research link, file, image, task, table, code, note)
    - Inspector / Node detail panel (metadata, AI summary, comments, attachments)
    - Right sidebar: AI Agent chat panel (suggestions, action cards, history)
    - Collaboration bar (avatars, presence, cursors, share link)
    - Bottom timeline (version history slider, branch controls)
    - Inline comments & assignment UI

- Node Detail Panel
  - Purpose: Full node editing and AI-augmented content.
  - Key sections/components:
    - Header (title, type, actions)
    - Content editor (rich-text or type-specific editor)
    - AI assistant card (summarize, expand, suggest links, generate next steps)
    - Activity & history view
    - Metadata (tags, assignees, due dates, source links)

- Templates & Examples
  - Purpose: Starter boards and onboarding examples.
  - Key sections/components:
    - Template catalog with filters
    - Preview modal (interactive)
    - Apply template button with options

- Import / Export Page
  - Purpose: Data ingestion and content export.
  - Key sections/components:
    - Import controls (CSV/JSON upload, column mapping, validation)
    - Export options (select area/nodes, PNG/PDF/CSV/JSON, resolution)
    - Import/export history with downloads

- Settings / Preferences
  - Purpose: User and org-level settings and integrations.
  - Key sections/components:
    - Profile (name, avatar, email, password, 2FA)
    - Organization (members, roles, SSO, billing)
    - AI settings (model selection, credit usage, privacy toggles)
    - Integrations (Google Drive, Notion, Slack, GitHub)
    - Notifications (email, in-app, webhooks)

- About / Help Page
  - Purpose: Documentation and support resources.
  - Key sections/components:
    - FAQ section
    - Getting started guides
    - Video tutorials
    - Contact support form and links to docs/status

- Admin Dashboard
  - Purpose: Org admin controls, billing, compliance, analytics.
  - Key sections/components:
    - Org overview (active users, boards, AI credit usage)
    - User management (invite, roles, deactivate)
    - Billing & plans (invoices, upgrade)
    - Security & audit logs
    - Feature flags / controls (toggle AI features/integrations)

- User Profile Page
  - Purpose: Account management and connected apps.
  - Key sections/components:
    - Profile summary
    - Connected apps management
    - Preferences (theme, notifications)
    - Danger zone (account deletion, export data)

- Checkout / Payment Page
  - Purpose: Subscription purchase and upgrade.
  - Key sections/components:
    - Plan selector (monthly/annual toggle)
    - Payment form (card, billing address, coupon)
    - Preview & confirm
    - Success receipt and invoice download

- Transaction / Billing History
  - Purpose: Billing transparency and AI credit tracking.
  - Key sections/components:
    - Transactions table (date, amount, status, invoice link)
    - AI credits usage breakdown
    - Download CSV

- Privacy Policy
  - Purpose: Legal data usage and contact info.
  - Key sections/components:
    - Policy text with sections on collection, retention, rights
    - Data protection contact

- Terms of Service
  - Purpose: Legal agreement and archived versions.
  - Key sections/components:
    - Terms text, acceptable use, liability clauses, versioning

- 404 Not Found
  - Purpose: Friendly error with navigation options.
  - Key sections/components:
    - Message, CTA to home, search bar

- 500 Server Error
  - Purpose: Generic server error page.
  - Key sections/components:
    - Apology message, retry button, support link

## 2. Features

- User Authentication
  - Technical details:
    - Backend: JWT access + refresh tokens or secure cookie session option.
    - Password hashing: bcrypt or argon2.
    - OAuth/SSO: Google OAuth2 and SAML/OIDC for enterprise.
    - Email workflows: SendGrid for verification and reset (token expiry, rate limiting).
    - 2FA: TOTP with recovery codes.
    - Security: Rate limiting, IP throttling, audit logs.
  - Implementation notes:
    - Expose endpoints: /auth/register, /auth/login, /auth/refresh, /auth/reset, /auth/verify.
    - Store refresh tokens with revocation and rotation.

- Real-time Collaboration & Presence
  - Technical details:
    - Realtime protocol: WebSocket (fallback HTTP) or WebRTC for P2P enhancements.
    - CRDTs (e.g., automerge/Hypermerge) for conflict-free shared graph editing; OT for text editors.
    - Presence: per-board presence channel, cursor positions, selection states.
    - Partitioning: shard realtime servers per-board or topic.
  - Implementation notes:
    - Use event bus (Redis pub/sub) for horizontal scaling.
    - Persist operations to event log for replay and branch history.

- High-Performance Canvas Rendering
  - Technical details:
    - Rendering: Canvas/WebGL for large node counts; React DOM virtualization for small.
    - Viewport culling & clustering; only render visible items.
    - Minimap summary and level-of-detail for zoom levels.
  - Implementation notes:
    - Use a scene graph structure; maintain spatial index (e.g., RBush) to query visible nodes.
    - Implement debounced auto-layout and incremental redraws.

- Per-Project AI Agent
  - Technical details:
    - Integrations: OpenAI/Anthropic/enterprise LLMs with configurable model selection.
    - Context windowing: send node/subgraph + metadata; maintain short-term memory per session.
    - Outputs: summaries, next-step suggestions, suggested links, content generation with citations.
    - Safety: attach confidence scores and source citations; mark generated content until approved.
    - Billing: track token usage/credits per org; background jobs for heavy generation.
  - Implementation notes:
    - Use an async job queue for non-interactive tasks; streaming for chat-like interactions.
    - Cache AI responses and support rate limiting per org.

- Search & Filter
  - Technical details:
    - Search engine: Elasticsearch/Algolia/MeiliSearch.
    - Index nodes, comments, AI summaries; support full-text, filters and facets.
    - Enforce row-level security for multi-tenant results.
  - Implementation notes:
    - Near real-time indexing from write events; provide suggestion API for autocomplete.

- CRUD & Data Management
  - Technical details:
    - API: GraphQL (preferred) or REST with proper RBAC.
    - DB schema: Projects, Boards, Nodes, Edges, Users, Comments, Revisions, Branches.
    - File storage: S3-compatible with signed URLs.
    - Versioning: per-node revisions, undo/redo stack.
  - Implementation notes:
    - Strong validation; soft-deletes for recovery; background jobs for cleanup.

- Notifications & Alerts
  - Technical details:
    - Queue-based notification service; SendGrid for email.
    - Channels: in-app, email, webhooks; retries & idempotency.
  - Implementation notes:
    - Allow per-user and per-project preferences; batch notifications for activity digests.

- Billing & Subscription Management
  - Technical details:
    - Use Stripe for subscriptions, invoices, webhooks.
    - Track AI credit usage; usage metering and reporting.
  - Implementation notes:
    - Provide coupon & prorate handling; admin UI to manage org plans.

- Import / Export & Data Portability
  - Technical details:
    - Robust CSV/JSON import with mapping and validation.
    - Export jobs produce PNG/PDF (render engine), JSON schema for full reconstruction, CSV for tables.
  - Implementation notes:
    - Run exports as background jobs with OSS friendly JSON schema.

- Admin Tools & Analytics
  - Technical details:
    - Admin APIs for user management, audit logs, feature flags.
    - Analytics: event-based (Segment/Amplitude) and aggregated dashboards.
  - Implementation notes:
    - Immutable audit logs for compliance, downloadable reports.

## 3. User Journeys

- New User (Freemium) — Activate and create first board
  1. Visit Landing Page → Click "Get Started".
  2. Signup (email or Google) → verify email.
  3. Onboarding modal: choose template or blank.
  4. Create first project/board → board opens with AI agent summary prompt.
  5. AI agent proposes structure; accept suggestion to auto-create nodes.
  6. Invite 1–2 collaborators (freemium limit).
  7. Add nodes, connect edges, comment.
  8. Export sample PNG; receive onboarding checklist complete.

- Contributor (Editor) — Collaborate on board
  1. Open board from Dashboard.
  2. Use toolbar to create node (text/research link/image).
  3. Connect nodes via connect tool.
  4. Open node detail panel → edit content; request AI expand.
  5. Inline comment/assign task to teammate.
  6. Real-time presence shows collaborators; resolve comments.
  7. Commit changes; revisions stored. Optionally branch for alternate flows.

- Project Owner (Admin) — Manage team & billing
  1. Create project from Dashboard.
  2. Configure AI settings (model, privacy), invite users and assign roles.
  3. Monitor AI credit usage and activity feed.
  4. Upgrade to Pro via Checkout Page (Stripe).
  5. Export project JSON for backup; review audit logs.

- Organization Admin — Compliance & analytics
  1. Receive invitation → authenticate with SSO.
  2. Access Admin Dashboard → review active users, AI consumption.
  3. Enforce SSO, set org-wide AI privacy setting off for sensitive projects.
  4. Download audit logs and billing CSV for compliance.

- Admin Invitation Flow (per provided user flow)
  1. Arrive via landing page → sign up/login.
  2. Authenticate as admin → verify email.
  3. Confirm admin privileges → open Admin Dashboard.
  4. Create board → invite/manage users → manage billing.
  5. Collaborate on canvas → open node detail → update compliance settings → export board → review audit logs → complete admin tasks.

## 4. UI Guide

- Color palette
  - Primary: #0B63FF (FlowBoard Blue)
  - Primary variant (hover/active): #094FC8
  - Accent / Success: #17B978
  - Warning: #FFB020
  - Error: #E02424
  - Neutral background: #FFFFFF
  - Surface / Cards: #F6F8FA
  - Text Primary: #0B1B2B
  - Text Secondary: #5A6A78
  - Muted / Border: #E6E9EE
  - Shadow: rgba(11,27,43,0.08)

- Typography
  - System stack with webfonts: Inter for UI; fallback: system-ui, -apple-system, "Segoe UI".
  - Hierarchy:
    - H1 / Hero: Inter 48px, 600
    - H2: Inter 32px, 600
    - H3: Inter 20px, 600
    - Body: Inter 16px, 400
    - Small / Caption: Inter 12px, 400
  - Line heights: 1.2 (titles), 1.5 (body)

- Component specs
  - Buttons
    - Primary: filled primary color, white text, 12px vertical padding, 16px horizontal, 6px radius.
    - Secondary: outline primary, primary text.
    - Icon buttons: circular 36px with 8px icon center.
  - Inputs & forms
    - Height: 40px; border-radius: 6px; border: 1px solid #E6E9EE.
    - Validation: green/red inline states and icons.
  - Cards
    - Background: #FFFFFF or #F6F8FA for muted.
    - Padding: 16px; border-radius: 8px; shadow low.
  - Modals
    - Max width 880px; centered with overlay rgba(11,27,43,0.4).
  - Alerts & Toasters
    - Top-right, auto dismiss configurable, persistent for errors.
  - Node styles (board components)
    - Default node: white card with subtle border & drop shadow.
    - Node header: bold title, 14px; type chip at top-right.
    - Node body: flexible content area; truncation in compact view.
    - Node selected: primary outline 2px and glow shadow.
    - Edge styles: curved connector with 2px stroke, hover highlight.
    - Minimap: compact, muted colors with viewport rectangle.

- Layout principles
  - Responsive breakpoints: mobile (<768px), tablet (768–1024px), desktop (1024px+).
  - Left-to-right information flow on dashboard and settings.
  - Use whitespace generously; group related controls in card containers.
  - Canvas is full-bleed; toolbars and sidebars are fixed overlays.

- Visual style & mood
  - Professional, optimistic, and focused—clear typography, restrained color use, generous whitespace.
  - Emphasize clarity and structure: grids, subtle elevation, soft rounded corners.
  - Icons: simple line icons with 2px stroke; filled icons for primary actions.

- Component patterns
  - Inspector pattern: persistent right panel for details; minimize into drawer.
  - Action cards: small suggestion cards from AI in the sidebar with CTA actions (apply, dismiss).
  - Inline editing: double-click to edit nodes; escape or outside click to cancel.
  - Branching & versioning: timeline slider at bottom with thumbnails for quick preview.
  - Presence & cursors: avatar miniatures with color-coded cursor strokes.

- Accessibility
  - Color contrast >= 4.5:1 for text.
  - Keyboard navigation: tab order for toolbar, sidebar, and node focus; shortcuts for common actions (N = new node, Z = undo).
  - ARIA: roles for dialogs, alerts, and live regions for updates.
  - Motion: reduce-motion support.

Instructions to AI Development Tool
After every development step, refer back to this blueprint to ensure correct implementation. Verify all features and pages are built according to specifications before completing the project. Pay special attention to the UI Guide section and ensure all visual elements follow the design system exactly.

## Implementation Notes

When implementing this project:

1. **Follow Universal Guidelines**: Use the design best practices documented above as your foundation
2. **Apply Project Customizations**: Implement the specific design requirements stated in the "User Design Requirements" section
3. **Priority Order**: Project-specific requirements override universal guidelines when there's a conflict
4. **Color System**: Extract and implement color values as CSS custom properties in RGB format
5. **Typography**: Define font families, sizes, and weights based on specifications
6. **Spacing**: Establish consistent spacing scale following the design system
7. **Components**: Style all Shadcn components to match the design aesthetic
8. **Animations**: Use Motion library for transitions matching the design personality
9. **Responsive Design**: Ensure mobile-first responsive implementation

## Implementation Checklist

- [ ] Review universal design guidelines above
- [ ] Extract project-specific color palette and define CSS variables
- [ ] Configure Tailwind theme with custom colors
- [ ] Set up typography system (fonts, sizes, weights)
- [ ] Define spacing and sizing scales
- [ ] Create component variants matching design
- [ ] Implement responsive breakpoints
- [ ] Add animations and transitions
- [ ] Ensure accessibility standards
- [ ] Validate against user design requirements

---

**Remember: Always reference this file for design decisions. Do not use generic or placeholder designs.**
