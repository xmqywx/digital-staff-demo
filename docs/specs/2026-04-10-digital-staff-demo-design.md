# Digital Staff Solution -- Frontend Demo Design Spec

> **Project**: Digital Staff Solution Dashboard Demo
> **Date**: 2026-04-10
> **Status**: Draft
> **Tech Stack**: React 19 + Vite + Tailwind CSS + shadcn/ui + motion + Lucide React
> **Deploy**: GitHub Pages (static build, mock data)

---

## 1. Project Goal

Build a complete, production-quality frontend demo of the Digital Staff Solution platform. All data is mocked -- no backend required. The demo should feel like a real product, not a prototype. Users can click through every page, interact with forms, see animations, and experience the full product flow.

This is an independent product -- a **Digital Human Hosting Platform**. It is NOT tied to YepAI or any specific vertical. The platform enables any tenant (individual or enterprise) to create, configure, and deploy AI digital humans across 15+ communication channels.

---

## 2. Design System

### 2.1 Visual Direction

**Reference**: Linear, Vercel Dashboard, Relay.app -- clean, minimal, professional tool aesthetic.

**What we avoid**:
- No purple (overused in AI products)
- No emoji anywhere in the UI
- No gradient hero sections or "AI glow" effects
- No "chatbot" or "AI assistant" framing -- this is a professional platform

### 2.2 Color Palette

```
Primary:       #171717 (neutral-900)     -- primary text, buttons, active states
Secondary:     #0A0A0A (neutral-950)     -- sidebar background
Accent:        #2563EB (blue-600)        -- links, active indicators, primary CTA
Accent Hover:  #1D4ED8 (blue-700)
Success:       #16A34A (green-600)       -- running status, success
Warning:       #D97706 (amber-600)       -- idle status, warnings
Danger:        #DC2626 (red-600)         -- error, stopped, critical
Muted:         #737373 (neutral-500)     -- secondary text, placeholders
Border:        #E5E5E5 (neutral-200)     -- dividers, card borders
Surface:       #FAFAFA (neutral-50)      -- page background
Card:          #FFFFFF                   -- card backgrounds
```

Dark mode support via shadcn/ui built-in theming.

### 2.3 Typography

```
Font Family:   Inter (sans-serif), fallback: system-ui
Monospace:     JetBrains Mono (for code/config blocks)

Page Title:    text-2xl  font-semibold  tracking-tight
Section Title: text-lg   font-semibold
Card Title:    text-sm   font-medium
Body:          text-sm   font-normal
Caption:       text-xs   text-muted-foreground
```

### 2.4 Component Library

All UI components from **shadcn/ui**:
- Button, Input, Select, Textarea, Switch, Slider, Tabs, Badge, Avatar
- Card, Dialog, Sheet, Dropdown Menu, Command (search), Toast
- Table, Data Table (with sorting/filtering)
- Sidebar, Breadcrumb, Separator

Animations via **motion** (framer-motion successor):
- Page transitions: fade + slight Y translate (150ms)
- Card hover: subtle scale(1.01) + shadow lift
- Status changes: color transitions (200ms ease)
- List items: staggered fade-in on mount
- Modals: scale from 0.95 + fade (200ms)

Icons exclusively from **Lucide React** -- no emoji, no custom SVG unless absolutely necessary.

### 2.5 Layout

```
+--sidebar(240px)--+--------main content area--------+
|                  |  breadcrumb / page header        |
|  Logo            |  --------------------------------|
|  Nav items       |                                  |
|  ...             |  page content                    |
|                  |                                  |
|  Tenant switcher |                                  |
|  User menu       |                                  |
+------------------+----------------------------------+
```

- Sidebar: collapsible (icon-only mode at 64px)
- Main content: max-width 1280px, centered, px-6 py-6
- Responsive: sidebar becomes bottom sheet on mobile (<768px)

---

## 3. Page Inventory

### 3.0 Auth Pages (outside dashboard layout)

| Page | Route | Description |
| --- | --- | --- |
| Login | `/login` | Email + password form, Google/GitHub OAuth buttons |
| Register | `/register` | Name, email, password, use case selector |
| Forgot Password | `/forgot-password` | Email input |

**Style**: Centered card on subtle grid background. Left panel with product tagline on desktop.

### 3.1 Onboarding Flow

| Step | Route | Description |
| --- | --- | --- |
| Welcome | `/onboarding` | "Welcome to Digital Staff" + 3 path cards: Personal / Business / Developer |
| Create First | `/onboarding/create` | Template picker (6 templates) or "Start from scratch" |
| Connect Channel | `/onboarding/channel` | Channel icon grid, click to see setup preview |
| Choose Plan | `/onboarding/plan` | Free / Pro / Enterprise pricing cards |
| Done | `/onboarding/done` | Success state + "Go to Dashboard" CTA |

### 3.2 Dashboard Home

**Route**: `/dashboard`

**Layout**:

Row 1: 4 stat cards
- Active Digital Humans: `3 / 10` (running / plan limit)
- Today's Conversations: `247` (+18% badge)
- Credits Remaining: `41,200 / 50,000` (progress bar)
- Pending Approvals: `2` (danger badge if > 0)

Row 2: 2 columns
- Left (2/3): Conversation volume area chart (7-day, hourly granularity)
- Right (1/3): Credit usage by model donut chart

Row 3: 2 columns
- Left: Recent activity list (10 items, timestamped)
- Right: Digital human status cards (horizontal scroll)

### 3.3 Digital Humans Module

| Page | Route | Description |
| --- | --- | --- |
| List | `/digital-humans` | Grid/list toggle, status filter, search |
| Create | `/digital-humans/new` | Multi-step creation wizard |
| Detail | `/digital-humans/:id` | Tabbed editor (10 tabs) |
| Test Chat | `/digital-humans/:id/chat` | Full-screen chat interface |

#### Digital Human Card (Grid View)

```
+--card (hover: shadow-md)--------------------+
|  [Avatar]                                    |
|  Name: Marketing Specialist        [status]  |
|  Model: Claude Sonnet                        |
|  Channels: [TG] [Slack] [Web]               |
|                                              |
|  Today: 45 conversations                    |
|  Credits: 2,350 used                        |
|                                              |
|  [Chat]  [Edit]  [...]                      |
+----------------------------------------------+
```

Status badge colors:
- Running: green dot + "Running"
- Idle: amber dot + "Idle"
- Starting: blue dot + pulsing animation + "Starting"
- Stopped: gray dot + "Stopped"
- Error: red dot + "Error"

#### Creation Wizard (6 steps)

Step 1 -- Method: Template gallery grid OR "Blank" card
Step 2 -- Basic Info: Name, description, avatar upload
Step 3 -- Persona: Role input, personality tag selector, communication style, custom instructions (markdown editor), values & boundaries (markdown editor)
Step 4 -- Model: Provider select, model select (dynamic), temperature slider, max tokens, failover chain
Step 5 -- Channel: Channel icon grid, click to configure (show inline form per channel)
Step 6 -- Review: Summary of all config, "Create" button

Progress indicator: horizontal step bar at top, step labels visible.

After creation: provisioning progress animation (5-step vertical stepper with animated transitions).

#### Detail Editor (10 Tabs)

| Tab | Content |
| --- | --- |
| Overview | Status banner + start/stop/restart buttons, 4 stat cards, recent conversations list, quick actions |
| Persona | IDENTITY.md editor (monaco-style textarea), SOUL.md editor, template quick-apply dropdown |
| Skills | Installed skills table (name, version, status, toggle), "Add Skill" button opens marketplace sheet |
| Knowledge | Source table (name, type, status, doc count), "Add Source" button (file upload / URL / manual FAQ) |
| Channels | Connected channel cards, "Add Channel" button opens channel selector |
| Model | Provider/model selectors, temperature/max tokens sliders, failover chain drag-and-drop list, BYOK input |
| Memory | Searchable memory entries list, stats (total entries, storage), add/delete actions |
| Autonomy | Level toggle (supervised/autonomous), command whitelist tag input, HITL rules table |
| API & MCP | REST endpoint display + code snippets (tabs: cURL/TypeScript/Python), MCP toggle + endpoint + Claude Desktop config JSON, API key table |
| Logs | Conversation history table, tool execution log table, runtime log (mock streaming text) |

### 3.4 Conversations Module

| Page | Route | Description |
| --- | --- | --- |
| List | `/conversations` | Table with agent/channel/status filters, search |
| Detail | `/conversations/:id` | Chat timeline + user profile sidebar + tool call inspector |

#### Conversation Detail Layout

```
+--breadcrumb: Conversations > Marketing Specialist -- Zhang San (Telegram)--+
|                                                                             |
|  +--chat timeline (flex-1)-----+  +--right panel (320px)----------------+  |
|  |                             |  |  User Profile                       |  |
|  |  [User msg bubble]         |  |  Name: Zhang San                    |  |
|  |  [Agent msg bubble]        |  |  Channel: Telegram                  |  |
|  |  [System: tool_use card]   |  |  First seen: 2026-03-15             |  |
|  |  [Agent msg bubble]        |  |  Conversations: 12                  |  |
|  |                             |  |                                     |  |
|  |                             |  |  AI Summary                        |  |
|  |                             |  |  Topic: ...                        |  |
|  |                             |  |  Sentiment: Positive               |  |
|  |                             |  |                                     |  |
|  +--input bar------------------+  |  Tool Calls (3)                    |  |
|  | [input] [send]    [attach] |  |  1. web_search -- success          |  |
|  +-----------------------------+  |  2. fetch_data -- success          |  |
|                                   |  3. send_email -- HITL pending     |  |
|                                   +-------------------------------------+  |
+-----------------------------------------------------------------------------+
```

Message bubbles:
- User: right-aligned, bg-neutral-100, rounded-2xl rounded-br-md
- Agent: left-aligned, bg-white border, rounded-2xl rounded-bl-md
- System/Tool: center, collapsible card with icon + tool name + status badge

### 3.5 HITL Approvals Module

| Page | Route | Description |
| --- | --- | --- |
| Queue | `/approvals` | Card list sorted by risk level |
| Settings | `/approvals/settings` | Approval rules config form |

#### Approval Card

```
+--card border-l-4 border-red-500----------------------------------+
|  [badge: HIGH RISK]                              2 min ago        |
|                                                                   |
|  DevOps Digital Human wants to execute:                                   |
|  +--code block bg-neutral-50----------------------------------+  |
|  |  Tool: shell_execute                                        |  |
|  |  Command: kubectl rollout restart deployment/api            |  |
|  +------------------------------------------------------------+  |
|                                                                   |
|  Context: "User asked to restart the API service"                 |
|                                                                   |
|  [Approve (green)]  [Reject (red)]  [Modify (outline)]  [View]   |
|                                                                   |
|  Timer icon  Auto-reject in 28 minutes                            |
+-------------------------------------------------------------------+
```

Risk level border colors:
- Critical: red-500 border-l-4
- High: orange-500
- Medium: amber-500
- Low: green-500

### 3.6 Analytics Module

| Page | Route | Description |
| --- | --- | --- |
| Overview | `/analytics` | KPI cards + trend charts |
| Performance | `/analytics/performance` | Per-digital-human metrics, comparison table |
| Channels | `/analytics/channels` | Per-channel volume/response time |
| Insights | `/analytics/insights` | Topic classification, sentiment chart |
| Busiest Time | `/analytics/busiest-time` | Hour x Day heatmap |
| Costs | `/analytics/costs` | Token usage by model, credit trend, cost per conversation |

Charts library: **Recharts** (lightweight, React-native, works with shadcn/ui aesthetic).

### 3.7 Template Gallery

| Page | Route | Description |
| --- | --- | --- |
| Browse | `/templates` | Filterable grid of template cards |
| Detail | `/templates/:id` | Full description + included skills + demo chat preview |

**8 templates (mock data)**:
1. Customer Support -- retail/ecommerce
2. Legal Advisor -- law firms
3. AI Tutor -- education
4. Tech Support -- SaaS companies
5. HR Assistant -- enterprise internal
6. Sales Development Rep -- B2B
7. Personal Assistant -- individuals
8. Healthcare Guide -- clinics

Each card: preview image placeholder, name, category badge, rating, use count, skill count, "Use Template" button.

### 3.8 Skill Marketplace

| Page | Route | Description |
| --- | --- | --- |
| Browse | `/skills` | Grid/list of available skills |
| Detail | `/skills/:id` | Description, SKILL.toml preview, SKILL.md preview, install button |
| Create | `/skills/create` | Split-pane editor (SKILL.toml form + SKILL.md markdown) |

**12 mock skills**:
web-search, email-composer, calendar-manager, knowledge-search, code-executor, data-analyzer, crm-connector, ticket-creator, document-reader, social-publisher, translation, image-analyzer

### 3.9 Integrations Module

| Page | Route | Description |
| --- | --- | --- |
| List | `/integrations` | Two sections: Channels + Third-party, card grid |
| Detail | `/integrations/:id` | Setup form (mock, shows connected state) |

**Channel cards** (11): Telegram, Slack, Discord, WhatsApp, WeChat, Lark, LINE, Email, SMS, DingTalk, Web Chat Widget

**Integration cards** (8): Shopify, HubSpot, Mailchimp, Zendesk, Klaviyo, GitHub, Notion, Google Calendar

Each card: icon, name, description one-liner, status badge (Connected / Not Connected), "Configure" button.

### 3.10 Settings Module

| Page | Route | Description |
| --- | --- | --- |
| General | `/settings` | Tenant name, logo upload, domain |
| Team | `/settings/team` | Members table + invite dialog + role selector |
| Billing | `/settings/billing` | Current plan card, usage meters, plan comparison, invoice table |
| Notifications | `/settings/notifications` | Toggle switches for email/slack/in-app |
| Security | `/settings/security` | Password change form, 2FA toggle, session list |
| Developer | `/settings/developer` | API docs link, webhook debug, MCP config |
| Profile | `/settings/profile` | Name, email, avatar, language, timezone |

### 3.11 Test Chat Interface

**Route**: `/digital-humans/:id/chat`

Full-screen chat layout (no sidebar):
- Top bar: back arrow + digital human avatar + name + status badge
- Chat area: message bubbles with mock streaming effect (motion animated text reveal)
- Input bar: text input + send button + attach button
- Typing indicator: three-dot pulse animation

Pre-loaded with 3-5 mock conversation messages. User can type and get a mock "streaming" response (pre-written text revealed character by character with motion).

---

## 4. Navigation Structure

### 4.1 Sidebar

```
[Logo: "Digital Staff"]

-- MAIN --
[LayoutDashboard]  Dashboard           /dashboard
[Bot]              Digital Humans       /digital-humans         badge: {running}
[MessageCircle]    Conversations        /conversations          badge: {unread}
[ShieldCheck]      Approvals            /approvals              badge: {pending}
[BarChart3]        Analytics            /analytics

-- RESOURCES --
[LayoutGrid]       Templates            /templates
[Puzzle]           Skills               /skills
[Link2]            Integrations         /integrations

-- BOTTOM --
[Settings]         Settings             /settings
[User avatar]      User menu            (dropdown: profile, theme toggle, logout)
```

Active state: bg-accent/10 text-accent font-medium, left border-2 border-accent.

### 4.2 Breadcrumbs

All pages show breadcrumbs below the top bar:
`Dashboard > Digital Humans > Marketing Specialist > Persona`

---

## 5. Data Architecture (Mock)

### 5.1 Mock Data Files

```
src/data/
  digital-humans.ts    -- 5 mock digital humans with full config
  conversations.ts     -- 20 mock conversations with messages
  approvals.ts         -- 5 mock HITL approvals (3 pending, 2 resolved)
  templates.ts         -- 8 agent templates
  skills.ts            -- 12 marketplace skills
  integrations.ts      -- 19 integration configs (11 channels + 8 third-party)
  analytics.ts         -- chart data (7-day hourly, daily, monthly)
  team.ts              -- 4 mock team members
  billing.ts           -- plan info, usage, invoices
  activity.ts          -- 20 recent activity items
```

### 5.2 State Management

**Zustand** for client state (simple, no backend):

| Store | Purpose |
| --- | --- |
| `useAuthStore` | Mock auth state (logged in user, tenant) |
| `useDigitalHumanStore` | CRUD operations on mock digital humans |
| `useConversationStore` | Selected conversation, mock messages |
| `useThemeStore` | Light/dark mode toggle |
| `useSidebarStore` | Collapsed/expanded state |

All mutations are in-memory only (lost on refresh). This is a demo.

### 5.3 Routing

**React Router v7** with `createHashRouter` (for GitHub Pages compatibility -- actual URLs will be `/#/path`). Route definitions below use logical paths:

```
/login                          -- AuthLayout
/register                       -- AuthLayout
/forgot-password                -- AuthLayout
/onboarding/*                   -- OnboardingLayout
/dashboard                      -- DashboardLayout
/digital-humans                 -- DashboardLayout
/digital-humans/new             -- DashboardLayout
/digital-humans/:id             -- DashboardLayout
/digital-humans/:id/chat        -- ChatLayout (full screen)
/conversations                  -- DashboardLayout
/conversations/:id              -- DashboardLayout
/approvals                      -- DashboardLayout
/approvals/settings             -- DashboardLayout
/analytics/*                    -- DashboardLayout
/templates                      -- DashboardLayout
/templates/:id                  -- DashboardLayout
/skills                         -- DashboardLayout
/skills/:id                     -- DashboardLayout
/skills/create                  -- DashboardLayout
/integrations                   -- DashboardLayout
/integrations/:id               -- DashboardLayout
/settings/*                     -- DashboardLayout
```

---

## 6. Project Structure

```
DigitalStaffDemo/
  public/
    favicon.svg
    avatars/                    -- 5 digital human avatar images
  src/
    components/
      ui/                      -- shadcn/ui components (auto-generated)
      layout/
        dashboard-layout.tsx
        auth-layout.tsx
        onboarding-layout.tsx
        chat-layout.tsx
        sidebar.tsx
        header.tsx
        breadcrumbs.tsx
      dashboard/
        stat-card.tsx
        activity-feed.tsx
        human-status-row.tsx
      digital-humans/
        human-card.tsx
        human-grid.tsx
        creation-wizard/
          step-method.tsx
          step-basic-info.tsx
          step-persona.tsx
          step-model.tsx
          step-channels.tsx
          step-review.tsx
        detail/
          overview-tab.tsx
          persona-tab.tsx
          skills-tab.tsx
          knowledge-tab.tsx
          channels-tab.tsx
          model-tab.tsx
          memory-tab.tsx
          autonomy-tab.tsx
          api-mcp-tab.tsx
          logs-tab.tsx
        provisioning-progress.tsx
      conversations/
        conversation-list.tsx
        conversation-detail.tsx
        message-bubble.tsx
        tool-call-card.tsx
        user-profile-panel.tsx
      approvals/
        approval-card.tsx
        approval-queue.tsx
        hitl-settings-form.tsx
      analytics/
        overview-charts.tsx
        performance-charts.tsx
        channel-analytics.tsx
        insights-panel.tsx
        heatmap.tsx
        cost-charts.tsx
      templates/
        template-card.tsx
        template-grid.tsx
        template-detail.tsx
      skills/
        skill-card.tsx
        skill-grid.tsx
        skill-detail.tsx
        skill-editor.tsx
      integrations/
        integration-card.tsx
        integration-grid.tsx
        channel-setup.tsx
      settings/
        general-form.tsx
        team-table.tsx
        billing-panel.tsx
        notification-toggles.tsx
        security-form.tsx
        developer-panel.tsx
        profile-form.tsx
      chat/
        chat-interface.tsx
        streaming-message.tsx
        typing-indicator.tsx
    data/
      digital-humans.ts
      conversations.ts
      approvals.ts
      templates.ts
      skills.ts
      integrations.ts
      analytics.ts
      team.ts
      billing.ts
      activity.ts
    stores/
      auth.ts
      digital-humans.ts
      conversations.ts
      theme.ts
      sidebar.ts
    pages/
      login.tsx
      register.tsx
      forgot-password.tsx
      onboarding/
        index.tsx
        create.tsx
        channel.tsx
        plan.tsx
        done.tsx
      dashboard.tsx
      digital-humans/
        index.tsx
        new.tsx
        detail.tsx
        [id]/chat.tsx
      conversations/
        index.tsx
        detail.tsx
      approvals/
        index.tsx
        settings.tsx
      analytics/
        index.tsx
        performance.tsx
        channels.tsx
        insights.tsx
        busiest-time.tsx
        costs.tsx
      templates/
        index.tsx
        detail.tsx
      skills/
        index.tsx
        detail.tsx
        create.tsx
      integrations/
        index.tsx
        detail.tsx
      settings/
        index.tsx
        team.tsx
        billing.tsx
        notifications.tsx
        security.tsx
        developer.tsx
        profile.tsx
    lib/
      utils.ts                 -- cn() helper, formatters
      constants.ts             -- status colors, channel icons, model lists
    styles/
      globals.css              -- tailwind directives, custom properties
    router.tsx
    main.tsx
  index.html
  package.json
  vite.config.ts
  tailwind.config.ts
  tsconfig.json
  components.json              -- shadcn/ui config
```

---

## 7. Key Interactions & Animations

### 7.1 Page Transitions
Every route change: content area fades in (opacity 0->1) + slides up (y: 8px -> 0) over 150ms. Sidebar stays static.

### 7.2 Digital Human Card Hover
Scale(1.01), shadow transitions from shadow-sm to shadow-md, 150ms ease.

### 7.3 Status Badge Pulse
"Starting" status: the green/blue dot pulses (scale 1->1.4->1, opacity 1->0.5->1, 1.5s infinite).

### 7.4 Provisioning Stepper
Each step animates in sequence: icon spins while in-progress, check mark scales in (0->1) on complete, text color transitions.

### 7.5 Mock Chat Streaming
Pre-written response text revealed character-by-character at ~30 chars/second, with a blinking cursor. motion's `animate` with `transition={{ duration: text.length / 30 }}`.

### 7.6 Sidebar Collapse
Width transitions from 240px to 64px over 200ms. Labels fade out, icons remain centered. Tooltip on hover shows label in collapsed mode.

### 7.7 Data Table Sort/Filter
Rows animate with staggered fade (20ms delay per row) on filter change.

---

## 8. Build & Deploy

### 8.1 Build Config
- Vite with React plugin
- Base path: `./` (relative, for GitHub Pages)
- Output: `dist/`
- All routes handled client-side (hash router for GitHub Pages compatibility)

### 8.2 GitHub Pages Deploy
```bash
npm run build
# dist/ folder pushed to gh-pages branch
# or use GitHub Actions workflow
```

### 8.3 Dependencies

```json
{
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-router-dom": "^7.0.0",
    "zustand": "^5.0.0",
    "motion": "^12.0.0",
    "lucide-react": "^0.500.0",
    "recharts": "^3.0.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^3.0.0",
    "date-fns": "^4.0.0"
  },
  "devDependencies": {
    "vite": "^6.0.0",
    "@vitejs/plugin-react-swc": "^4.0.0",
    "typescript": "^5.8.0",
    "tailwindcss": "^4.0.0",
    "@tailwindcss/vite": "^4.0.0",
    "@types/react": "^19.0.0"
  }
}
```

---

## 9. Scope Boundaries

### In Scope
- All pages listed in Section 3 (35+ pages)
- Full navigation with working routes
- Mock data for all entities
- Light/dark mode
- Responsive layout (desktop + tablet + mobile)
- All animations listed in Section 7
- Form interactions (validation, state changes)
- Mock chat with streaming effect
- GitHub Pages deployable build

### Out of Scope
- Real API calls / backend
- Real authentication
- Real-time WebSocket
- i18n (English only for demo)
- Testing (no unit/e2e tests for demo)
- SEO / SSR
- PWA / Service Worker
- CI/CD pipeline (manual deploy)

---

## 10. Page Count Summary

| Module | Pages | Priority | Notes |
| --- | --- | --- | --- |
| Auth | 1 (login) | P0 | Register + forgot-password are P2 |
| Dashboard | 1 | P0 | Core entry point |
| Digital Humans | 4 (list, create, detail, chat) | P0 | Core demo flow |
| Conversations | 2 (list, detail) | P0 | Shows real value |
| Approvals | 2 (queue, settings) | P0 | Key differentiator (HITL) |
| Templates | 2 (browse, detail) | P1 | Supporting module |
| Skills | 2 (browse, detail) | P1 | Create page is P2 |
| Analytics | 2 (overview, costs) | P1 | Other 4 sub-pages are P2 |
| Settings | 2 (general, billing) | P1 | Other 5 sub-pages are P2 |
| Onboarding | 5 | P2 | Nice-to-have flow |
| Integrations | 2 | P2 | Visual completeness |
| Auth (remaining) | 2 (register, forgot-password) | P2 | Low demo value |
| Analytics (remaining) | 4 (performance, channels, insights, busiest-time) | P2 | Visual variety |
| Settings (remaining) | 5 (team, notifications, security, developer, profile) | P2 | Completeness |
| Skills (create) | 1 | P2 | Advanced feature |
| **Total** | **37 pages** | | P0: 10, P1: 8, P2: 19 |

---

*Digital Staff Solution -- Frontend Demo Design Spec v1.0*
