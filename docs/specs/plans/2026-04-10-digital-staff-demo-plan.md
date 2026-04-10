# Digital Staff Solution Demo — Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete, production-quality static frontend demo of the Digital Staff Solution platform with 37 pages, mock data, and deploy to GitHub Pages.

**Architecture:** React 19 SPA with hash router, all data mocked via Zustand stores backed by static TypeScript data files. Components from shadcn/ui, animations from motion, icons from Lucide React. No backend.

**Tech Stack:** React 19, Vite 6, TypeScript 5.8, Tailwind CSS 4, shadcn/ui, motion 12, Lucide React, Zustand 5, React Router 7, Recharts 3

**Spec:** `docs/specs/2026-04-10-digital-staff-demo-design.md`

**Priority:** P0 tasks (10 core pages) first, then P1 (8 pages), then P2 (19 pages).

---

## Chunk 1: Project Scaffold & Core Layout

### Task 1: Initialize Vite + React project

**Files:**
- Create: `package.json`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `tsconfig.app.json`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/styles/globals.css`
- Create: `components.json`

- [ ] **Step 1: Scaffold project**

```bash
cd /Users/ying/Documents/YepAI/DigitalStaffDemo
npm create vite@latest . -- --template react-swc-ts
```

If directory not empty, confirm overwrite for config files only.

- [ ] **Step 2: Install core dependencies**

```bash
npm install react@^19 react-dom@^19 react-router-dom@^7 zustand@^5 motion@^12 lucide-react recharts@^3 class-variance-authority clsx tailwind-merge date-fns
```

- [ ] **Step 3: Install dev dependencies**

```bash
npm install -D tailwindcss@^4 @tailwindcss/vite @types/react @types/react-dom
```

- [ ] **Step 4: Configure Vite**

`vite.config.ts`:
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

- [ ] **Step 5: Configure globals.css**

`src/styles/globals.css`:
```css
@import "tailwindcss";

@theme {
  --color-background: #fafafa;
  --color-foreground: #171717;
  --color-card: #ffffff;
  --color-card-foreground: #171717;
  --color-primary: #171717;
  --color-primary-foreground: #fafafa;
  --color-secondary: #f5f5f5;
  --color-secondary-foreground: #171717;
  --color-muted: #f5f5f5;
  --color-muted-foreground: #737373;
  --color-accent: #2563eb;
  --color-accent-foreground: #ffffff;
  --color-destructive: #dc2626;
  --color-border: #e5e5e5;
  --color-input: #e5e5e5;
  --color-ring: #2563eb;
  --color-success: #16a34a;
  --color-warning: #d97706;
  --radius-sm: 0.25rem;
  --radius-md: 0.375rem;
  --radius-lg: 0.5rem;
  --radius-xl: 0.75rem;
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}

@layer base {
  * { @apply border-border; }
  body { @apply bg-background text-foreground font-sans antialiased; }
}
```

- [ ] **Step 6: Configure path alias in tsconfig**

`tsconfig.app.json` — add:
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": { "@/*": ["./src/*"] }
  }
}
```

- [ ] **Step 7: Initialize shadcn/ui**

```bash
npx shadcn@latest init
```

Select: New York style, Neutral base color, CSS variables: yes.

- [ ] **Step 8: Install initial shadcn components**

```bash
npx shadcn@latest add button input card badge avatar separator tabs dropdown-menu dialog sheet command toast sidebar breadcrumb switch slider select textarea table tooltip
```

- [ ] **Step 9: Create lib/utils.ts**

`src/lib/utils.ts`:
```typescript
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat().format(n)
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  })
}

export function timeAgo(date: string): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000)
  if (seconds < 60) return `${seconds}s ago`
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
  return `${Math.floor(seconds / 86400)}d ago`
}
```

- [ ] **Step 10: Verify dev server starts**

```bash
npm run dev
```

Expected: Dev server starts at http://localhost:5173, blank page renders without errors.

- [ ] **Step 11: Commit**

```bash
git init
echo "node_modules\ndist\n.DS_Store" > .gitignore
git add -A
git commit -m "chore: scaffold project with Vite, React 19, Tailwind 4, shadcn/ui"
```

---

### Task 2: Create constants & types

**Files:**
- Create: `src/lib/constants.ts`
- Create: `src/types/index.ts`

- [ ] **Step 1: Define types**

`src/types/index.ts`:
```typescript
export type RuntimeStatus = 'running' | 'idle' | 'starting' | 'stopped' | 'error'
export type RiskLevel = 'low' | 'medium' | 'high' | 'critical'
export type PlanTier = 'free' | 'pro' | 'enterprise'
export type ChannelType = 'telegram' | 'slack' | 'discord' | 'whatsapp' | 'wechat' | 'lark' | 'line' | 'email' | 'sms' | 'dingtalk' | 'web'
export type ApprovalStatus = 'pending' | 'approved' | 'rejected' | 'timeout'

export interface DigitalHuman {
  id: string
  name: string
  slug: string
  description: string
  avatarUrl: string
  runtimeStatus: RuntimeStatus
  model: { provider: string; model: string }
  channels: ChannelType[]
  todayConversations: number
  todayCredits: number
  totalConversations: number
  totalMessages: number
  satisfactionScore: number
  avgResponseTime: number
  createdAt: string
  lastActiveAt: string
  persona: {
    role: string
    personality: string[]
    communicationStyle: string
    identity: string
    soul: string
  }
  autonomy: {
    level: 'supervised' | 'autonomous'
    approvalRequiredTools: string[]
    allowedCommands: string[]
  }
  skills: SkillInstall[]
  knowledgeSources: KnowledgeSource[]
  mcpEnabled: boolean
  apiEnabled: boolean
}

export interface SkillInstall {
  skillId: string
  name: string
  version: string
  category: string
  enabled: boolean
}

export interface KnowledgeSource {
  id: string
  name: string
  type: 'file' | 'url' | 'faq'
  status: 'trained' | 'processing' | 'error'
  docCount: number
  updatedAt: string
}

export interface Conversation {
  id: string
  digitalHumanId: string
  digitalHumanName: string
  channelType: ChannelType
  userName: string
  lastMessage: string
  messageCount: number
  status: 'active' | 'ended' | 'human_takeover'
  topic?: string
  sentiment?: 'positive' | 'neutral' | 'negative'
  startedAt: string
  lastMessageAt: string
}

export interface Message {
  id: string
  role: 'user' | 'agent' | 'system'
  content: string
  timestamp: string
  toolCalls?: ToolCall[]
}

export interface ToolCall {
  id: string
  toolName: string
  status: 'success' | 'error' | 'pending'
  input?: string
  output?: string
  duration?: number
}

export interface Approval {
  id: string
  digitalHumanId: string
  digitalHumanName: string
  toolName: string
  toolInput: string
  contextSummary: string
  riskLevel: RiskLevel
  status: ApprovalStatus
  decidedBy?: string
  decisionNote?: string
  timeoutAt: string
  createdAt: string
}

export interface Template {
  id: string
  name: string
  category: string
  description: string
  rating: number
  useCount: number
  skillCount: number
  previewImageUrl: string
}

export interface Skill {
  id: string
  name: string
  version: string
  description: string
  author: string
  category: string
  installCount: number
  icon: string
}

export interface Integration {
  id: string
  name: string
  type: 'channel' | 'third-party'
  description: string
  icon: string
  connected: boolean
  complexity: 'simple' | 'medium' | 'complex'
}

export interface TeamMember {
  id: string
  name: string
  email: string
  role: 'owner' | 'admin' | 'member' | 'viewer'
  avatarUrl: string
  lastActive: string
}

export interface Invoice {
  id: string
  date: string
  amount: number
  plan: string
  status: 'paid' | 'pending' | 'overdue'
}

export interface ActivityItem {
  id: string
  type: 'conversation' | 'approval' | 'system' | 'billing'
  message: string
  digitalHumanName?: string
  timestamp: string
}
```

- [ ] **Step 2: Define constants**

`src/lib/constants.ts`:
```typescript
import type { RuntimeStatus, RiskLevel, ChannelType } from '@/types'

export const STATUS_CONFIG: Record<RuntimeStatus, { label: string; color: string; dotClass: string }> = {
  running:  { label: 'Running',  color: 'text-success',  dotClass: 'bg-success' },
  idle:     { label: 'Idle',     color: 'text-warning',  dotClass: 'bg-warning' },
  starting: { label: 'Starting', color: 'text-accent',   dotClass: 'bg-accent animate-pulse' },
  stopped:  { label: 'Stopped',  color: 'text-muted-foreground', dotClass: 'bg-muted-foreground' },
  error:    { label: 'Error',    color: 'text-destructive', dotClass: 'bg-destructive' },
}

export const RISK_CONFIG: Record<RiskLevel, { label: string; borderClass: string; badgeVariant: string }> = {
  critical: { label: 'Critical', borderClass: 'border-l-red-500',    badgeVariant: 'destructive' },
  high:     { label: 'High',     borderClass: 'border-l-orange-500', badgeVariant: 'destructive' },
  medium:   { label: 'Medium',   borderClass: 'border-l-amber-500',  badgeVariant: 'warning' },
  low:      { label: 'Low',      borderClass: 'border-l-green-500',  badgeVariant: 'secondary' },
}

export const CHANNEL_CONFIG: Record<ChannelType, { label: string; icon: string }> = {
  telegram:  { label: 'Telegram',  icon: 'Send' },
  slack:     { label: 'Slack',     icon: 'Hash' },
  discord:   { label: 'Discord',   icon: 'Gamepad2' },
  whatsapp:  { label: 'WhatsApp',  icon: 'Phone' },
  wechat:    { label: 'WeChat',    icon: 'MessageCircle' },
  lark:      { label: 'Lark',      icon: 'Bird' },
  line:      { label: 'LINE',      icon: 'MessageSquare' },
  email:     { label: 'Email',     icon: 'Mail' },
  sms:       { label: 'SMS',       icon: 'Smartphone' },
  dingtalk:  { label: 'DingTalk',  icon: 'Bell' },
  web:       { label: 'Web Chat',  icon: 'Globe' },
}

export const MODEL_PROVIDERS = [
  { value: 'anthropic', label: 'Anthropic', models: ['Claude Opus', 'Claude Sonnet', 'Claude Haiku'] },
  { value: 'openai', label: 'OpenAI', models: ['GPT-4o', 'GPT-4o mini', 'o3'] },
  { value: 'openrouter', label: 'OpenRouter', models: ['Auto', 'Custom'] },
  { value: 'ollama', label: 'Ollama (Local)', models: ['Llama 3', 'Mistral', 'Gemma'] },
  { value: 'gemini', label: 'Google Gemini', models: ['Gemini Pro', 'Gemini Flash'] },
]

export const PERSONALITY_TAGS = [
  'Friendly', 'Professional', 'Casual', 'Formal',
  'Humorous', 'Empathetic', 'Direct', 'Patient',
  'Technical', 'Creative',
]
```

- [ ] **Step 3: Commit**

```bash
git add src/types src/lib/constants.ts
git commit -m "feat: add core types and constants"
```

---

### Task 3: Create mock data

**Files:**
- Create: `src/data/digital-humans.ts`
- Create: `src/data/conversations.ts`
- Create: `src/data/approvals.ts`
- Create: `src/data/templates.ts`
- Create: `src/data/skills.ts`
- Create: `src/data/integrations.ts`
- Create: `src/data/analytics.ts`
- Create: `src/data/team.ts`
- Create: `src/data/billing.ts`
- Create: `src/data/activity.ts`

- [ ] **Step 1: Create digital-humans mock data**

`src/data/digital-humans.ts` — 5 digital humans with full config:
1. Marketing Specialist (running, Claude Sonnet, Telegram+Slack)
2. Customer Support (running, Claude Haiku, Web+WhatsApp)
3. DevOps Engineer (idle, Claude Sonnet, Telegram)
4. Legal Advisor (stopped, GPT-4o, Web)
5. Personal Assistant (running, Claude Haiku, Telegram+Discord)

Each should have complete `DigitalHuman` objects with realistic persona, skills, knowledge sources.

- [ ] **Step 2: Create conversations mock data**

`src/data/conversations.ts` — 20 conversations across the 5 digital humans, with 3-8 messages each. Include at least one with tool calls, one with HITL-intercepted tool call, one with human_takeover status.

- [ ] **Step 3: Create approvals mock data**

`src/data/approvals.ts` — 5 approvals: 3 pending (critical, high, medium), 1 approved, 1 rejected. Each with realistic tool names (shell_execute, email_send, http_request).

- [ ] **Step 4: Create templates mock data**

`src/data/templates.ts` — 8 templates matching the product PRD: Customer Support, Legal Advisor, AI Tutor, Tech Support, HR Assistant, Sales Dev Rep, Personal Assistant, Healthcare Guide.

- [ ] **Step 5: Create skills mock data**

`src/data/skills.ts` — 12 skills: web-search, email-composer, calendar-manager, knowledge-search, code-executor, data-analyzer, crm-connector, ticket-creator, document-reader, social-publisher, translation, image-analyzer.

- [ ] **Step 6: Create integrations mock data**

`src/data/integrations.ts` — 11 channel integrations + 8 third-party integrations. Some marked connected, most not.

- [ ] **Step 7: Create analytics mock data**

`src/data/analytics.ts` — 7-day hourly conversation volume, daily credit usage, model breakdown, channel breakdown. Generate realistic time-series data.

- [ ] **Step 8: Create team, billing, activity mock data**

`src/data/team.ts` — 4 team members (owner, admin, 2 members).
`src/data/billing.ts` — Pro plan, usage at ~80% of limits, 5 invoices.
`src/data/activity.ts` — 20 recent activity items (conversations, approvals, system events).

- [ ] **Step 9: Commit**

```bash
git add src/data
git commit -m "feat: add comprehensive mock data for all modules"
```

---

### Task 4: Create Zustand stores

**Files:**
- Create: `src/stores/auth.ts`
- Create: `src/stores/digital-humans.ts`
- Create: `src/stores/conversations.ts`
- Create: `src/stores/theme.ts`
- Create: `src/stores/sidebar.ts`

- [ ] **Step 1: Create auth store**

`src/stores/auth.ts`:
```typescript
import { create } from 'zustand'

interface AuthState {
  isLoggedIn: boolean
  user: { name: string; email: string; avatarUrl: string; role: string } | null
  tenant: { name: string; plan: string; slug: string } | null
  login: () => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: false,
  user: null,
  tenant: null,
  login: () => set({
    isLoggedIn: true,
    user: { name: 'Neo Xu', email: 'neo@digitalstaff.ai', avatarUrl: '/avatars/user.png', role: 'owner' },
    tenant: { name: 'Acme Corp', plan: 'pro', slug: 'acme' },
  }),
  logout: () => set({ isLoggedIn: false, user: null, tenant: null }),
}))
```

- [ ] **Step 2: Create theme store**

`src/stores/theme.ts`:
```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ThemeState {
  theme: 'light' | 'dark'
  toggle: () => void
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'light',
      toggle: () => set((s) => {
        const next = s.theme === 'light' ? 'dark' : 'light'
        document.documentElement.classList.toggle('dark', next === 'dark')
        return { theme: next }
      }),
    }),
    { name: 'dss-theme' }
  )
)
```

- [ ] **Step 3: Create sidebar store**

`src/stores/sidebar.ts`:
```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SidebarState {
  collapsed: boolean
  toggle: () => void
  setCollapsed: (v: boolean) => void
}

export const useSidebarStore = create<SidebarState>()(
  persist(
    (set) => ({
      collapsed: false,
      toggle: () => set((s) => ({ collapsed: !s.collapsed })),
      setCollapsed: (v) => set({ collapsed: v }),
    }),
    { name: 'dss-sidebar' }
  )
)
```

- [ ] **Step 4: Create digital-humans store**

`src/stores/digital-humans.ts` — wraps mock data with CRUD actions (create, update, delete, start, stop, restart). All mutations are in-memory only.

- [ ] **Step 5: Create conversations store**

`src/stores/conversations.ts` — wraps mock conversations with selectedId state, message append (for mock chat).

- [ ] **Step 6: Commit**

```bash
git add src/stores
git commit -m "feat: add Zustand stores for auth, theme, sidebar, digital humans, conversations"
```

---

### Task 5: Create layout components

**Files:**
- Create: `src/components/layout/dashboard-layout.tsx`
- Create: `src/components/layout/auth-layout.tsx`
- Create: `src/components/layout/chat-layout.tsx`
- Create: `src/components/layout/app-sidebar.tsx`
- Create: `src/components/layout/header.tsx`
- Create: `src/components/layout/breadcrumbs.tsx`

- [ ] **Step 1: Create app-sidebar**

`src/components/layout/app-sidebar.tsx` — using shadcn Sidebar component. Contains:
- Logo "Digital Staff" at top
- Main nav section: Dashboard, Digital Humans, Conversations, Approvals, Analytics
- Resources section: Templates, Skills, Integrations
- Bottom: Settings link, user avatar dropdown (profile, theme toggle, logout)
- Active state: bg-accent/10 text-accent font-medium with left border
- Badge counts from mock data
- Collapsible (icon-only mode)

- [ ] **Step 2: Create header**

`src/components/layout/header.tsx` — top bar inside main content area. Contains:
- Sidebar collapse toggle button (PanelLeftClose icon)
- Breadcrumbs component
- Right side: Command search trigger (Search icon + "Cmd+K"), theme toggle (Sun/Moon), notification bell

- [ ] **Step 3: Create breadcrumbs**

`src/components/layout/breadcrumbs.tsx` — reads current route path and generates breadcrumb links. Uses shadcn Breadcrumb component.

- [ ] **Step 4: Create dashboard-layout**

`src/components/layout/dashboard-layout.tsx`:
```tsx
import { SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from './app-sidebar'
import { Header } from './header'
import { Outlet } from 'react-router-dom'

export function DashboardLayout() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 p-6 max-w-[1280px] mx-auto w-full">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
```

- [ ] **Step 5: Create auth-layout**

`src/components/layout/auth-layout.tsx` — centered card on subtle dot-grid background. Two columns on desktop (left: branding panel, right: form outlet). Single column on mobile.

- [ ] **Step 6: Create chat-layout**

`src/components/layout/chat-layout.tsx` — full-screen layout (no sidebar). Top bar with back arrow + digital human info + status. Outlet for chat content.

- [ ] **Step 7: Commit**

```bash
git add src/components/layout
git commit -m "feat: add dashboard, auth, chat layouts with sidebar and header"
```

---

### Task 6: Set up router

**Files:**
- Create: `src/router.tsx`
- Modify: `src/main.tsx`

- [ ] **Step 1: Create router with all routes**

`src/router.tsx` — use `createHashRouter`. Define all routes with lazy imports. Group by layout:
- AuthLayout: /login, /register, /forgot-password
- DashboardLayout: /dashboard, /digital-humans/*, /conversations/*, /approvals/*, /analytics/*, /templates/*, /skills/*, /integrations/*, /settings/*
- ChatLayout: /digital-humans/:id/chat
- Root redirect: / -> /dashboard (if logged in) or /login

- [ ] **Step 2: Create placeholder pages**

Create a simple placeholder component for every page that just renders the page name as h1. This ensures all routes work before building real pages.

- [ ] **Step 3: Update main.tsx**

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import './styles/globals.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
```

- [ ] **Step 4: Verify all routes render**

Navigate to each route in the browser, verify the correct layout renders with the placeholder page content.

- [ ] **Step 5: Commit**

```bash
git add src/router.tsx src/main.tsx src/pages
git commit -m "feat: set up hash router with all routes and placeholder pages"
```

---

### Task 7: Create shared UI components

**Files:**
- Create: `src/components/shared/stat-card.tsx`
- Create: `src/components/shared/status-badge.tsx`
- Create: `src/components/shared/page-header.tsx`
- Create: `src/components/shared/empty-state.tsx`
- Create: `src/components/shared/channel-icon.tsx`
- Create: `src/components/shared/risk-badge.tsx`
- Create: `src/components/shared/page-transition.tsx`

- [ ] **Step 1: Create stat-card**

`src/components/shared/stat-card.tsx` — card with: icon (Lucide), title, value (large), subtitle/trend badge. Used on dashboard and detail pages.

- [ ] **Step 2: Create status-badge**

`src/components/shared/status-badge.tsx` — colored dot + label for runtime status. Pulsing animation for "starting".

- [ ] **Step 3: Create page-header**

`src/components/shared/page-header.tsx` — page title + optional description + optional right-side action buttons.

- [ ] **Step 4: Create empty-state**

`src/components/shared/empty-state.tsx` — centered icon + title + description + optional CTA button. Used when lists are empty.

- [ ] **Step 5: Create channel-icon**

`src/components/shared/channel-icon.tsx` — renders Lucide icon for a channel type, using CHANNEL_CONFIG mapping.

- [ ] **Step 6: Create risk-badge**

`src/components/shared/risk-badge.tsx` — colored badge for risk levels (critical/high/medium/low).

- [ ] **Step 7: Create page-transition**

`src/components/shared/page-transition.tsx` — motion wrapper that applies fade+slideUp on mount:
```tsx
import { motion } from 'motion/react'

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.15 }}
    >
      {children}
    </motion.div>
  )
}
```

- [ ] **Step 8: Commit**

```bash
git add src/components/shared
git commit -m "feat: add shared UI components (stat-card, status-badge, page-header, etc.)"
```

---

## Chunk 2: P0 Pages — Login, Dashboard, Digital Humans

### Task 8: Login page

**Files:**
- Create: `src/pages/login.tsx`

- [ ] **Step 1: Build login page**

Two-column layout (auth-layout provides structure). Right column contains:
- "Welcome back" heading
- Email input
- Password input
- "Sign in" button (on click: authStore.login() then navigate to /dashboard)
- Divider "or continue with"
- Google + GitHub OAuth buttons (mock — just call login())
- "Don't have an account? Sign up" link

- [ ] **Step 2: Verify login flow**

Click Sign In -> should redirect to /dashboard with sidebar visible.

- [ ] **Step 3: Commit**

```bash
git add src/pages/login.tsx
git commit -m "feat: add login page with mock auth"
```

---

### Task 9: Dashboard page

**Files:**
- Create: `src/pages/dashboard.tsx`
- Create: `src/components/dashboard/stat-cards.tsx`
- Create: `src/components/dashboard/conversation-chart.tsx`
- Create: `src/components/dashboard/credit-donut.tsx`
- Create: `src/components/dashboard/activity-feed.tsx`
- Create: `src/components/dashboard/human-status-row.tsx`

- [ ] **Step 1: Create stat-cards row**

4 stat cards using shared StatCard component:
- Active Digital Humans: 3/10 (Bot icon)
- Today's Conversations: 247, +18% badge (MessageCircle icon)
- Credits Remaining: 41,200/50,000 with progress bar (Zap icon)
- Pending Approvals: 2, danger badge (ShieldAlert icon)

- [ ] **Step 2: Create conversation-chart**

Recharts AreaChart showing 7-day hourly conversation volume. Light blue fill, no grid, clean axis labels.

- [ ] **Step 3: Create credit-donut**

Recharts PieChart (donut) showing credit usage by model: Haiku (60%), Sonnet (30%), GPT-4o (10%).

- [ ] **Step 4: Create activity-feed**

Scrollable list of ActivityItems. Each row: icon (by type), message text, timestamp (timeAgo). Max 10 items.

- [ ] **Step 5: Create human-status-row**

Horizontal scrollable row of mini digital human cards. Each: avatar, name, status badge, today's count.

- [ ] **Step 6: Assemble dashboard page**

`src/pages/dashboard.tsx` — compose all sections with PageTransition wrapper and PageHeader.

- [ ] **Step 7: Verify dashboard renders correctly**

Check all 4 stat cards, chart, donut, activity feed, status row render with mock data.

- [ ] **Step 8: Commit**

```bash
git add src/pages/dashboard.tsx src/components/dashboard
git commit -m "feat: add dashboard page with stats, charts, activity feed"
```

---

### Task 10: Digital Humans list page

**Files:**
- Create: `src/pages/digital-humans/index.tsx`
- Create: `src/components/digital-humans/human-card.tsx`
- Create: `src/components/digital-humans/human-grid.tsx`

- [ ] **Step 1: Create human-card**

Card component matching the design spec: avatar, name, status badge, model, channel icons, today stats, action buttons (Chat, Edit, More dropdown with Start/Stop/Duplicate/Delete).

Hover: shadow lift + subtle scale via motion.

- [ ] **Step 2: Create human-grid**

Grid container with responsive columns (1 col mobile, 2 col tablet, 3 col desktop). Includes:
- View toggle (grid/list) at top right
- Status filter tabs (All / Running / Idle / Stopped / Error)
- Search input
- "Create Digital Human" button (primary, navigates to /digital-humans/new)

List of HumanCard components with staggered fade-in animation.

- [ ] **Step 3: Assemble list page**

`src/pages/digital-humans/index.tsx` — PageHeader + HumanGrid.

- [ ] **Step 4: Commit**

```bash
git add src/pages/digital-humans/index.tsx src/components/digital-humans
git commit -m "feat: add digital humans list page with grid/list view and filters"
```

---

### Task 11: Digital Humans creation wizard

**Files:**
- Create: `src/pages/digital-humans/new.tsx`
- Create: `src/components/digital-humans/creation-wizard/wizard-shell.tsx`
- Create: `src/components/digital-humans/creation-wizard/step-method.tsx`
- Create: `src/components/digital-humans/creation-wizard/step-basic-info.tsx`
- Create: `src/components/digital-humans/creation-wizard/step-persona.tsx`
- Create: `src/components/digital-humans/creation-wizard/step-model.tsx`
- Create: `src/components/digital-humans/creation-wizard/step-channels.tsx`
- Create: `src/components/digital-humans/creation-wizard/step-review.tsx`
- Create: `src/components/digital-humans/provisioning-progress.tsx`

- [ ] **Step 1: Create wizard-shell**

Horizontal progress bar at top showing 6 steps. Step labels visible on desktop, numbers only on mobile. Back/Next buttons at bottom. Local state manages current step and form data.

- [ ] **Step 2: Create step-method**

Grid of cards: 8 template cards + 1 "Start from scratch" card. Template cards show name, category, description, skill count. Click template → pre-fill form data → advance to step 2.

- [ ] **Step 3: Create step-basic-info**

Form fields: Name (text input), Description (textarea), Avatar (image upload placeholder with default avatar).

- [ ] **Step 4: Create step-persona**

Form fields:
- Role (text input, e.g. "You are a marketing specialist at Acme Corp")
- Personality (multi-select chips from PERSONALITY_TAGS)
- Communication Style (select: Concise/Detailed/Balanced)
- Identity (textarea/markdown, maps to IDENTITY.md)
- Soul (textarea/markdown, maps to SOUL.md)

- [ ] **Step 5: Create step-model**

- Provider select (from MODEL_PROVIDERS)
- Model select (dynamic based on provider)
- Temperature slider (0.0-1.0, default 0.7)
- Max tokens number input (default 4096)
- Failover provider select (optional)
- BYOK text input (optional, masked)

- [ ] **Step 6: Create step-channels**

Grid of channel icons (from CHANNEL_CONFIG). Click to toggle selection. Selected channels show a green check overlay. No actual credential input (this is a demo).

- [ ] **Step 7: Create step-review**

Summary of all configured data in a structured layout. Sections: Basic Info, Persona, Model, Channels. "Create Digital Human" primary button.

- [ ] **Step 8: Create provisioning-progress**

Vertical stepper animation (motion). 5 steps:
1. Generating workspace...
2. Preparing runtime environment...
3. Starting digital human...
4. Waiting for readiness check...
5. Ready!

Each step animates in sequence (1s per step). Spinner while in-progress, check mark on complete. After all done, "Go to Detail" button appears.

- [ ] **Step 9: Assemble creation page**

`src/pages/digital-humans/new.tsx` — WizardShell with all steps. On final submit, show ProvisioningProgress, then navigate to detail page.

- [ ] **Step 10: Commit**

```bash
git add src/pages/digital-humans/new.tsx src/components/digital-humans/creation-wizard src/components/digital-humans/provisioning-progress.tsx
git commit -m "feat: add digital human creation wizard with 6 steps and provisioning animation"
```

---

### Task 12: Digital Humans detail page (10 tabs)

**Files:**
- Create: `src/pages/digital-humans/detail.tsx`
- Create: `src/components/digital-humans/detail/overview-tab.tsx`
- Create: `src/components/digital-humans/detail/persona-tab.tsx`
- Create: `src/components/digital-humans/detail/skills-tab.tsx`
- Create: `src/components/digital-humans/detail/knowledge-tab.tsx`
- Create: `src/components/digital-humans/detail/channels-tab.tsx`
- Create: `src/components/digital-humans/detail/model-tab.tsx`
- Create: `src/components/digital-humans/detail/memory-tab.tsx`
- Create: `src/components/digital-humans/detail/autonomy-tab.tsx`
- Create: `src/components/digital-humans/detail/api-mcp-tab.tsx`
- Create: `src/components/digital-humans/detail/logs-tab.tsx`

- [ ] **Step 1: Create detail page shell**

`src/pages/digital-humans/detail.tsx` — reads :id param, finds digital human from store. Top: status banner with start/stop/restart buttons. Below: shadcn Tabs with 10 tabs. Each tab renders its component.

- [ ] **Step 2: Create overview-tab**

4 stat cards + recent conversations list (last 5) + quick action buttons (Chat, View Logs, Duplicate).

- [ ] **Step 3: Create persona-tab**

Two textareas (Identity / Soul) with labels. Persona template quick-apply select. No rich editor needed for demo — plain textarea with monospace font is fine.

- [ ] **Step 4: Create skills-tab**

Table of installed skills: name, version, category, enabled (Switch toggle). "Add Skill" button (opens a Sheet with skill marketplace preview).

- [ ] **Step 5: Create knowledge-tab**

Table of knowledge sources: name, type badge, status badge, doc count, updated. "Add Source" button (opens dialog with file upload / URL input / FAQ form tabs).

- [ ] **Step 6: Create channels-tab**

Grid of channel cards (connected ones highlighted). Each shows: icon, name, status, message count. "Add Channel" button.

- [ ] **Step 7: Create model-tab**

Form: provider select, model select, temperature slider, max tokens input, failover chain (list with add/remove), BYOK input, cost estimation display.

- [ ] **Step 8: Create memory-tab**

Searchable list of mock memory entries (10 items). Each: content preview, timestamp, relevance score. Stats card: total entries, storage used. Add/delete buttons.

- [ ] **Step 9: Create autonomy-tab**

Level toggle (supervised/autonomous). Allowed commands tag input. HITL rules table: tool name, risk level, require approval switch.

- [ ] **Step 10: Create api-mcp-tab**

REST API section: endpoint URL in code block, tabbed code snippets (cURL / TypeScript / Python). MCP section: enable switch, endpoint URL, Claude Desktop config JSON in code block. API keys table with "Generate Key" button.

- [ ] **Step 11: Create logs-tab**

Two sub-tabs: Conversation History (table with pagination) and Tool Execution Log (table: timestamp, tool, status, duration).

- [ ] **Step 12: Commit**

```bash
git add src/pages/digital-humans/detail.tsx src/components/digital-humans/detail
git commit -m "feat: add digital human detail page with 10 tabs"
```

---

## Chunk 3: P0 Pages — Conversations, Approvals, Chat

### Task 13: Conversations list page

**Files:**
- Create: `src/pages/conversations/index.tsx`
- Create: `src/components/conversations/conversation-list.tsx`

- [ ] **Step 1: Create conversation-list**

shadcn DataTable with columns: Digital Human (avatar+name), Channel (icon+label), User, Last Message (truncated), Messages (count), Status (badge), Time (timeAgo). Filters: digital human select, channel select, status select. Search input.

- [ ] **Step 2: Assemble list page**

- [ ] **Step 3: Commit**

```bash
git add src/pages/conversations src/components/conversations
git commit -m "feat: add conversations list page with filters"
```

---

### Task 14: Conversation detail page

**Files:**
- Create: `src/pages/conversations/detail.tsx`
- Create: `src/components/conversations/conversation-detail.tsx`
- Create: `src/components/conversations/message-bubble.tsx`
- Create: `src/components/conversations/tool-call-card.tsx`
- Create: `src/components/conversations/user-profile-panel.tsx`

- [ ] **Step 1: Create message-bubble**

Three variants:
- User: right-aligned, bg-neutral-100, rounded with flat bottom-right corner
- Agent: left-aligned, white with border, rounded with flat bottom-left corner
- System/Tool: centered, renders ToolCallCard

- [ ] **Step 2: Create tool-call-card**

Collapsible card: icon + tool name + status badge. Expand to show input/output code blocks.

- [ ] **Step 3: Create user-profile-panel**

Right sidebar panel: user name, channel, first seen, conversation count. AI Summary section: topic, sentiment badge, resolution status. Tool calls list with status icons.

- [ ] **Step 4: Create conversation-detail**

Two-column layout (chat 2/3 + panel 1/3). Chat timeline with message bubbles. Input bar at bottom (text input + send button + attach icon). "Take Over" button.

- [ ] **Step 5: Assemble detail page**

- [ ] **Step 6: Commit**

```bash
git add src/pages/conversations/detail.tsx src/components/conversations
git commit -m "feat: add conversation detail page with message timeline and user panel"
```

---

### Task 15: Approvals queue page

**Files:**
- Create: `src/pages/approvals/index.tsx`
- Create: `src/components/approvals/approval-card.tsx`
- Create: `src/components/approvals/approval-queue.tsx`

- [ ] **Step 1: Create approval-card**

Card with left border colored by risk level. Content: risk badge, digital human name, tool name + input in code block, context summary, action buttons (Approve green / Reject red / Modify outline / View Full), countdown timer.

- [ ] **Step 2: Create approval-queue**

List of approval cards, sorted by risk. Tabs: Pending (with count) / History. History tab shows resolved approvals with decision + reviewer.

- [ ] **Step 3: Assemble page + settings page stub**

`src/pages/approvals/index.tsx` — PageHeader + ApprovalQueue.
`src/pages/approvals/settings.tsx` — form with approval rules config (tool list, notification channels, timeout, fallback action).

- [ ] **Step 4: Commit**

```bash
git add src/pages/approvals src/components/approvals
git commit -m "feat: add HITL approvals queue and settings pages"
```

---

### Task 16: Test chat interface

**Files:**
- Create: `src/pages/digital-humans/chat.tsx`
- Create: `src/components/chat/chat-interface.tsx`
- Create: `src/components/chat/streaming-message.tsx`
- Create: `src/components/chat/typing-indicator.tsx`

- [ ] **Step 1: Create typing-indicator**

Three dots with staggered pulse animation (motion). Renders inside an agent message bubble shape.

- [ ] **Step 2: Create streaming-message**

Takes a full text string, reveals it character-by-character at ~30 chars/second using motion. Shows a blinking cursor at the end while streaming.

- [ ] **Step 3: Create chat-interface**

Full-height flex layout:
- Top bar: back button (navigate to detail page), digital human avatar + name + status badge
- Message area: scrollable list of message bubbles, pre-loaded with 3 mock messages
- Input bar: text input + send button

On send:
1. Append user message to list
2. Show typing indicator (1.5s)
3. Replace with streaming-message (pre-written mock response)

- [ ] **Step 4: Assemble chat page**

`src/pages/digital-humans/chat.tsx` — ChatLayout wraps ChatInterface.

- [ ] **Step 5: Commit**

```bash
git add src/pages/digital-humans/chat.tsx src/components/chat
git commit -m "feat: add test chat interface with mock streaming responses"
```

---

## Chunk 4: P1 Pages — Templates, Skills, Analytics, Settings

### Task 17: Templates pages

**Files:**
- Create: `src/pages/templates/index.tsx`
- Create: `src/pages/templates/detail.tsx`
- Create: `src/components/templates/template-card.tsx`
- Create: `src/components/templates/template-grid.tsx`

- [ ] **Step 1: Create template-card**

Card: preview image placeholder (gray rectangle with Lucide icon), name, category badge, description (2 lines), rating stars, use count, skill count, "Use Template" button.

- [ ] **Step 2: Create template-grid**

Filterable grid: category tabs (All + 8 categories), search input. Responsive grid.

- [ ] **Step 3: Create template detail page**

Full description, skills list, "Use This Template" button (navigates to /digital-humans/new with template pre-selected).

- [ ] **Step 4: Commit**

```bash
git add src/pages/templates src/components/templates
git commit -m "feat: add template gallery browse and detail pages"
```

---

### Task 18: Skills pages

**Files:**
- Create: `src/pages/skills/index.tsx`
- Create: `src/pages/skills/detail.tsx`
- Create: `src/components/skills/skill-card.tsx`
- Create: `src/components/skills/skill-grid.tsx`

- [ ] **Step 1-3: Create skill card, grid, detail page**

Similar pattern to templates. Skill card: icon, name, version, author, description, category badge, install count, "Install" button. Detail page: full description, SKILL.toml preview in code block, install-to-agent selector.

- [ ] **Step 4: Commit**

```bash
git add src/pages/skills src/components/skills
git commit -m "feat: add skill marketplace browse and detail pages"
```

---

### Task 19: Analytics pages (overview + costs)

**Files:**
- Create: `src/pages/analytics/index.tsx`
- Create: `src/pages/analytics/costs.tsx`
- Create: `src/components/analytics/overview-charts.tsx`
- Create: `src/components/analytics/cost-charts.tsx`

- [ ] **Step 1: Create analytics overview**

4 stat cards (total conversations, messages, active digital humans, credits). Conversation trend area chart (30 days). Digital human ranking bar chart (top 5 by conversations).

- [ ] **Step 2: Create costs page**

Credit usage by model stacked bar chart. Credit consumption trend line chart (30 days). Cost per conversation metric card. Budget alert config (threshold input + toggle).

- [ ] **Step 3: Commit**

```bash
git add src/pages/analytics src/components/analytics
git commit -m "feat: add analytics overview and cost analysis pages"
```

---

### Task 20: Settings pages (general + billing)

**Files:**
- Create: `src/pages/settings/index.tsx`
- Create: `src/pages/settings/billing.tsx`
- Create: `src/components/settings/general-form.tsx`
- Create: `src/components/settings/billing-panel.tsx`

- [ ] **Step 1: Create general settings**

Form: tenant name input, logo upload placeholder, domain input. Save button (mock toast notification).

- [ ] **Step 2: Create billing page**

Current plan card (Pro, highlighted). Usage meters: 3 progress bars (Digital Humans 3/10, Messages 3,200/5,000, Credits 41,200/50,000). Plan comparison table (Free/Pro/Enterprise features). Invoice history table (5 rows). "Upgrade" and "Top Up Credits" buttons.

- [ ] **Step 3: Commit**

```bash
git add src/pages/settings src/components/settings
git commit -m "feat: add general settings and billing pages"
```

---

## Chunk 5: P2 Pages & Build

### Task 21: Remaining P2 pages (stubs with real layout)

**Files:**
- Create remaining page files under: `src/pages/`

- [ ] **Step 1: Create onboarding pages (5)**

Simple step-by-step flow with cards and selections. Minimal implementation — focused on layout, not deep interactivity.

- [ ] **Step 2: Create integrations pages (2)**

Grid of integration cards (channel + third-party). Detail page with setup form stub.

- [ ] **Step 3: Create remaining analytics pages (4)**

Performance, channels, insights, busiest-time. Each with basic chart + table layout using mock data.

- [ ] **Step 4: Create remaining settings pages (5)**

Team (member table + invite dialog), notifications (toggle switches), security (password form + 2FA toggle), developer (API docs link + webhook list), profile (name/email/avatar form).

- [ ] **Step 5: Create register + forgot-password pages**

Similar layout to login. Register: name + email + password + use case select. Forgot password: email input.

- [ ] **Step 6: Create skill create page**

Split-pane: left form (name, version, description, tools), right textarea (skill instructions markdown).

- [ ] **Step 7: Commit**

```bash
git add src/pages
git commit -m "feat: add all P2 pages (onboarding, integrations, remaining analytics/settings)"
```

---

### Task 22: Polish & responsive

- [ ] **Step 1: Add dark mode support**

Ensure all pages look correct in dark mode. Toggle in sidebar user menu. Check: backgrounds, borders, text colors, chart colors.

- [ ] **Step 2: Test responsive layout**

Check all pages at 768px and 375px. Sidebar should collapse to hamburger. Grids should stack. Tables should scroll horizontally.

- [ ] **Step 3: Add page transitions**

Wrap every page content with PageTransition component (if not already done).

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add dark mode, responsive layout, page transitions"
```

---

### Task 23: Build & deploy setup

- [ ] **Step 1: Verify production build**

```bash
npm run build
```

Expected: dist/ folder created with index.html and assets.

- [ ] **Step 2: Test production build locally**

```bash
npx serve dist
```

Navigate to http://localhost:3000, verify all routes work (hash router), verify assets load.

- [ ] **Step 3: Create GitHub Actions workflow**

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with: { path: dist }
      - uses: actions/deploy-pages@v4
```

- [ ] **Step 4: Final commit & push**

```bash
git add -A
git commit -m "chore: add GitHub Pages deploy workflow"
```

---

## Summary

| Chunk | Tasks | Pages | Priority |
| --- | --- | --- | --- |
| 1: Scaffold & Layout | 1-7 | 0 (infra) | P0 |
| 2: Core Pages | 8-12 | 4 (login, dashboard, DH list/create/detail) | P0 |
| 3: More Core | 13-16 | 5 (conversations, approvals, chat) | P0 |
| 4: Supporting | 17-20 | 8 (templates, skills, analytics, settings) | P1 |
| 5: Remaining & Deploy | 21-23 | 20 (all P2 + polish + deploy) | P2 |
| **Total** | **23 tasks** | **37 pages** | |

Estimated implementation: P0 (Chunks 1-3) produces a demo-able product. P1-P2 add completeness.
