import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Bot,
  MessageCircle,
  ShieldCheck,
  BarChart3,
  LayoutGrid,
  Puzzle,
  Link2,
  Settings,
  Sun,
  Moon,
  LogOut,
  ChevronsUpDown,
  User,
  ShoppingBag,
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
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useDigitalHumansStore } from '@/stores/digital-humans'
import { useAuthStore } from '@/stores/auth'
import { useThemeStore } from '@/stores/theme'
import { mockApprovals } from '@/data/approvals'

const mainNavItems = [
  { label: 'Dashboard', icon: LayoutDashboard, to: '/dashboard' },
  { label: 'Digital Humans', icon: Bot, to: '/digital-humans', badgeKey: 'running' as const },
  { label: 'Subscriptions', icon: ShoppingBag, to: '/subscriptions' },
  { label: 'Conversations', icon: MessageCircle, to: '/conversations' },
  { label: 'Approvals', icon: ShieldCheck, to: '/approvals', badgeKey: 'pending' as const },
  { label: 'Analytics', icon: BarChart3, to: '/analytics' },
]

const resourceNavItems = [
  { label: 'Templates', icon: LayoutGrid, to: '/templates' },
  { label: 'Skills', icon: Puzzle, to: '/skills' },
  { label: 'Integrations', icon: Link2, to: '/integrations' },
]

export function AppSidebar() {
  const navigate = useNavigate()
  const digitalHumans = useDigitalHumansStore((s) => s.digitalHumans)
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const { theme, toggle: toggleTheme } = useThemeStore()

  const runningCount = digitalHumans.filter((dh) => dh.runtimeStatus === 'running').length
  const pendingCount = mockApprovals.filter((a) => a.status === 'pending').length

  const getBadge = (key?: 'running' | 'pending') => {
    if (key === 'running' && runningCount > 0) return runningCount
    if (key === 'pending' && pendingCount > 0) return pendingCount
    return null
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<NavLink to="/dashboard" />} tooltip="Digital Staff">
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Bot className="size-4" />
              </div>
              <span className="truncate font-semibold">Digital Staff</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map((item) => {
                const badge = getBadge(item.badgeKey)
                return (
                  <SidebarMenuItem key={item.to}>
                    <SidebarMenuButton
                      tooltip={item.label}
                      render={
                        <NavLink to={item.to}>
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
                    {badge !== null && <SidebarMenuBadge>{badge}</SidebarMenuBadge>}
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Resources</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {resourceNavItems.map((item) => (
                <SidebarMenuItem key={item.to}>
                  <SidebarMenuButton
                    tooltip={item.label}
                    render={
                      <NavLink to={item.to}>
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
              tooltip="Settings"
              render={
                <NavLink to="/settings">
                  {({ isActive }) => (
                    <>
                      <Settings />
                      <span>Settings</span>
                      {isActive && <span className="sr-only">(current)</span>}
                    </>
                  )}
                </NavLink>
              }
            />
          </SidebarMenuItem>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <SidebarMenuButton
                    size="lg"
                    tooltip={user?.name ?? 'User'}
                  />
                }
              >
                <Avatar size="sm">
                  {user?.avatarUrl && <AvatarImage src={user.avatarUrl} alt={user.name} />}
                  <AvatarFallback>{user?.name?.charAt(0) ?? 'U'}</AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">{user?.name ?? 'Guest'}</span>
                  <span className="truncate text-xs text-muted-foreground">{user?.email ?? ''}</span>
                </div>
                <ChevronsUpDown className="ml-auto size-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="start" sideOffset={4}>
                <DropdownMenuItem onClick={() => navigate('/settings')}>
                  <User className="size-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={toggleTheme}>
                  {theme === 'light' ? <Moon className="size-4" /> : <Sun className="size-4" />}
                  {theme === 'light' ? 'Dark mode' : 'Light mode'}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => { logout(); navigate('/login'); }}>
                  <LogOut className="size-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
