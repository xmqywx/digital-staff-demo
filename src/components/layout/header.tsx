import { SidebarTrigger } from '@/components/ui/sidebar'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { useThemeStore } from '@/stores/theme'
import { Sun, Moon } from 'lucide-react'
import { Breadcrumbs } from './breadcrumbs'

export function Header() {
  const { theme, toggle } = useThemeStore()

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 !h-4" />
      <Breadcrumbs />
      <div className="ml-auto">
        <Button variant="ghost" size="icon-sm" onClick={toggle}>
          {theme === 'light' ? <Moon className="size-4" /> : <Sun className="size-4" />}
          <span className="sr-only">Toggle theme</span>
        </Button>
      </div>
    </header>
  )
}
