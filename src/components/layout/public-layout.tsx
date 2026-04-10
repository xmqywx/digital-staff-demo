import { Outlet, Link, useLocation } from 'react-router-dom'
import { Bot } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/stores/auth'

export function PublicLayout() {
  const { isLoggedIn } = useAuthStore()
  const location = useLocation()

  return (
    <div className="min-h-svh flex flex-col bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 font-semibold">
              <div className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Bot className="size-3.5" />
              </div>
              Digital Staff
            </Link>
            <nav className="hidden items-center gap-1 md:flex">
              <Link to="/marketplace">
                <Button
                  variant={location.pathname === '/marketplace' ? 'secondary' : 'ghost'}
                  size="sm"
                >
                  Marketplace
                </Button>
              </Link>
              <Link to="/pricing">
                <Button
                  variant={location.pathname === '/pricing' ? 'secondary' : 'ghost'}
                  size="sm"
                >
                  Pricing
                </Button>
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            {isLoggedIn ? (
              <Link to="/dashboard">
                <Button size="sm">Go to Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="outline" size="sm">
                    Log in
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">Get Started</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t bg-muted/30">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            Digital Staff Solution
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
