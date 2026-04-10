import { NavLink, Outlet } from 'react-router-dom'
import {
  LayoutDashboard,
  Building,
  Bot,
  DollarSign,
  ArrowLeft,
} from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarInset,
} from '@/components/ui/sidebar'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { useThemeStore } from '@/stores/theme'
import { Sun, Moon } from 'lucide-react'

const adminNavItems = [
  { label: 'Dashboard', icon: LayoutDashboard, to: '/admin' },
  { label: 'Tenants', icon: Building, to: '/admin/tenants' },
  { label: 'Digital Humans', icon: Bot, to: '/admin/digital-humans' },
  { label: 'Revenue', icon: DollarSign, to: '/admin/revenue' },
]

function AdminSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<NavLink to="/admin" />} tooltip="DSS Admin">
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-violet-600 text-white">
                <Building className="size-4" />
              </div>
              <span className="truncate font-semibold">DSS Admin</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {adminNavItems.map((item) => (
                <SidebarMenuItem key={item.to}>
                  <SidebarMenuButton
                    tooltip={item.label}
                    render={
                      <NavLink to={item.to} end={item.to === '/admin'}>
                        {({ isActive }) => (
                          <>
                            <item.icon />
                            <span>{item.label}</span>
                            {isActive && <span className="sr-only">(current)</span>}
                          </>
                        )}
                      </NavLink>
                    }
                  />
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Back to App"
              render={
                <NavLink to="/dashboard">
                  <ArrowLeft />
                  <span>Back to App</span>
                </NavLink>
              }
            />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}

function AdminHeader() {
  const { theme, toggle } = useThemeStore()

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 !h-4" />
      <span className="text-sm font-medium text-muted-foreground">Admin Console</span>
      <div className="ml-auto">
        <Button variant="ghost" size="icon-sm" onClick={toggle}>
          {theme === 'light' ? <Moon className="size-4" /> : <Sun className="size-4" />}
          <span className="sr-only">Toggle theme</span>
        </Button>
      </div>
    </header>
  )
}

export function AdminLayout() {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <SidebarInset>
        <AdminHeader />
        <main className="flex-1 p-6">
          <div className="mx-auto max-w-[1400px]">
            <Outlet />
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
