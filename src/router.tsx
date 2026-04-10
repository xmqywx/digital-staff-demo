import { createHashRouter } from 'react-router-dom'
import { AuthLayout } from '@/components/layout/auth-layout'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { ChatLayout } from '@/components/layout/chat-layout'
import { PublicLayout } from '@/components/layout/public-layout'
import { AdminLayout } from '@/components/layout/admin-layout'

import LandingPage from '@/pages/landing'
import MarketplacePage from '@/pages/marketplace/index'
import MarketplaceDetailPage from '@/pages/marketplace/detail'
import PricingPage from '@/pages/pricing'
import LoginPage from '@/pages/login'
import RegisterPage from '@/pages/register'
import ForgotPasswordPage from '@/pages/forgot-password'
import OnboardingWelcomePage from '@/pages/onboarding'
import OnboardingCreatePage from '@/pages/onboarding/create'
import OnboardingChannelPage from '@/pages/onboarding/channel'
import OnboardingPlanPage from '@/pages/onboarding/plan'
import OnboardingDonePage from '@/pages/onboarding/done'
import DashboardPage from '@/pages/dashboard'
import DigitalHumansPage from '@/pages/digital-humans'
import NewDigitalHumanPage from '@/pages/digital-humans/new'
import DigitalHumanDetailPage from '@/pages/digital-humans/detail'
import DigitalHumanChatPage from '@/pages/digital-humans/chat'
import ConversationsPage from '@/pages/conversations'
import ConversationDetailPage from '@/pages/conversations/detail'
import ApprovalsPage from '@/pages/approvals'
import ApprovalSettingsPage from '@/pages/approvals/settings'
import AnalyticsPage from '@/pages/analytics'
import PerformancePage from '@/pages/analytics/performance'
import ChannelsPage from '@/pages/analytics/channels'
import InsightsPage from '@/pages/analytics/insights'
import BusiestTimePage from '@/pages/analytics/busiest-time'
import CostsPage from '@/pages/analytics/costs'
import TemplatesPage from '@/pages/templates'
import TemplateDetailPage from '@/pages/templates/detail'
import SkillsPage from '@/pages/skills'
import SkillDetailPage from '@/pages/skills/detail'
import CreateSkillPage from '@/pages/skills/create'
import IntegrationsPage from '@/pages/integrations'
import IntegrationDetailPage from '@/pages/integrations/detail'
import SettingsPage from '@/pages/settings'
import TeamSettingsPage from '@/pages/settings/team'
import BillingSettingsPage from '@/pages/settings/billing'
import NotificationSettingsPage from '@/pages/settings/notifications'
import SecuritySettingsPage from '@/pages/settings/security'
import DeveloperSettingsPage from '@/pages/settings/developer'
import ProfileSettingsPage from '@/pages/settings/profile'
import SubscriptionsPage from '@/pages/subscriptions'
import AdminDashboardPage from '@/pages/admin'
import AdminTenantsPage from '@/pages/admin/tenants'
import AdminTenantDetailPage from '@/pages/admin/tenants/detail'
import AdminDigitalHumansPage from '@/pages/admin/digital-humans'
import AdminRevenuePage from '@/pages/admin/revenue'

export const router = createHashRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <LandingPage /> },
      { path: '/marketplace', element: <MarketplacePage /> },
      { path: '/marketplace/:id', element: <MarketplaceDetailPage /> },
      { path: '/pricing', element: <PricingPage /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
      { path: '/forgot-password', element: <ForgotPasswordPage /> },
    ],
  },
  { path: '/onboarding', element: <OnboardingWelcomePage /> },
  { path: '/onboarding/create', element: <OnboardingCreatePage /> },
  { path: '/onboarding/channel', element: <OnboardingChannelPage /> },
  { path: '/onboarding/plan', element: <OnboardingPlanPage /> },
  { path: '/onboarding/done', element: <OnboardingDonePage /> },
  {
    element: <DashboardLayout />,
    children: [
      { path: '/dashboard', element: <DashboardPage /> },
      { path: '/digital-humans', element: <DigitalHumansPage /> },
      { path: '/subscriptions', element: <SubscriptionsPage /> },
      { path: '/digital-humans/new', element: <NewDigitalHumanPage /> },
      { path: '/digital-humans/:id', element: <DigitalHumanDetailPage /> },
      { path: '/conversations', element: <ConversationsPage /> },
      { path: '/conversations/:id', element: <ConversationDetailPage /> },
      { path: '/approvals', element: <ApprovalsPage /> },
      { path: '/approvals/settings', element: <ApprovalSettingsPage /> },
      { path: '/analytics', element: <AnalyticsPage /> },
      { path: '/analytics/performance', element: <PerformancePage /> },
      { path: '/analytics/channels', element: <ChannelsPage /> },
      { path: '/analytics/insights', element: <InsightsPage /> },
      { path: '/analytics/busiest-time', element: <BusiestTimePage /> },
      { path: '/analytics/costs', element: <CostsPage /> },
      { path: '/templates', element: <TemplatesPage /> },
      { path: '/templates/:id', element: <TemplateDetailPage /> },
      { path: '/skills', element: <SkillsPage /> },
      { path: '/skills/:id', element: <SkillDetailPage /> },
      { path: '/skills/create', element: <CreateSkillPage /> },
      { path: '/integrations', element: <IntegrationsPage /> },
      { path: '/integrations/:id', element: <IntegrationDetailPage /> },
      { path: '/settings', element: <SettingsPage /> },
      { path: '/settings/team', element: <TeamSettingsPage /> },
      { path: '/settings/billing', element: <BillingSettingsPage /> },
      { path: '/settings/notifications', element: <NotificationSettingsPage /> },
      { path: '/settings/security', element: <SecuritySettingsPage /> },
      { path: '/settings/developer', element: <DeveloperSettingsPage /> },
      { path: '/settings/profile', element: <ProfileSettingsPage /> },
    ],
  },
  {
    element: <ChatLayout />,
    children: [
      { path: '/digital-humans/:digitalHumanId/chat', element: <DigitalHumanChatPage /> },
    ],
  },
  {
    element: <AdminLayout />,
    children: [
      { path: '/admin', element: <AdminDashboardPage /> },
      { path: '/admin/tenants', element: <AdminTenantsPage /> },
      { path: '/admin/tenants/:id', element: <AdminTenantDetailPage /> },
      { path: '/admin/digital-humans', element: <AdminDigitalHumansPage /> },
      { path: '/admin/revenue', element: <AdminRevenuePage /> },
    ],
  },
])
