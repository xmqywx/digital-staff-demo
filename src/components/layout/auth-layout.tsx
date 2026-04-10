import { Outlet } from 'react-router-dom'
import { Bot } from 'lucide-react'

export function AuthLayout() {
  return (
    <div className="flex min-h-svh">
      {/* Branding panel - hidden on mobile */}
      <div className="relative hidden w-1/2 flex-col justify-between bg-muted p-10 lg:flex">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="relative flex items-center gap-2 text-lg font-semibold">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Bot className="size-4" />
          </div>
          Digital Staff
        </div>
        <div className="relative">
          <blockquote className="space-y-2">
            <p className="text-lg">
              Build, deploy, and manage autonomous digital workers that handle
              real tasks across your favorite channels.
            </p>
            <footer className="text-sm text-muted-foreground">
              AI-powered workforce for modern teams
            </footer>
          </blockquote>
        </div>
        <div className="relative text-sm text-muted-foreground">
          Digital Staff Platform
        </div>
      </div>

      {/* Form area */}
      <div className="flex w-full flex-1 items-center justify-center p-6 lg:w-1/2">
        <div className="w-full max-w-sm">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
