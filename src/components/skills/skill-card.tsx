import {
  Search,
  Mail,
  Calendar,
  BookOpen,
  Terminal,
  BarChart3,
  Users,
  TicketCheck,
  FileText,
  Share2,
  Languages,
  Eye,
  Puzzle,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Skill } from '@/types'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface SkillCardProps {
  skill: Skill
}

const ICON_MAP: Record<string, LucideIcon> = {
  Search,
  Mail,
  Calendar,
  BookOpen,
  Terminal,
  BarChart3,
  Users,
  TicketCheck,
  FileText,
  Share2,
  Languages,
  Eye,
}

const CATEGORY_COLORS: Record<string, string> = {
  Research: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
  Communication: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
  Productivity: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
  Development: 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400',
  Analytics: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400',
  Integration: 'bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400',
  Support: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
  Marketing: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400',
  Language: 'bg-teal-100 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400',
  Vision: 'bg-cyan-100 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400',
}

export function SkillCard({ skill }: SkillCardProps) {
  const Icon = ICON_MAP[skill.icon] ?? Puzzle
  const colorClass =
    CATEGORY_COLORS[skill.category] ??
    'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'

  return (
    <Card className="flex flex-col hover:shadow-md transition-shadow">
      <CardContent className="flex flex-col gap-3 pt-4 flex-1">
        {/* Icon area */}
        <div className={`size-9 rounded-full flex items-center justify-center shrink-0 ${colorClass}`}>
          <Icon className="size-4" />
        </div>

        {/* Name + version */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-medium">{skill.name}</span>
          <span className="text-xs text-muted-foreground bg-muted rounded px-1.5 py-0.5">
            v{skill.version}
          </span>
        </div>

        {/* Author */}
        <p className="text-xs text-muted-foreground -mt-2">by {skill.author}</p>

        {/* Description */}
        <p className="text-sm text-foreground line-clamp-2">{skill.description}</p>

        {/* Category badge */}
        <Badge variant="secondary" className="w-fit">{skill.category}</Badge>
      </CardContent>

      <CardFooter className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {skill.installCount.toLocaleString()} installs
        </span>
        <Button variant="outline" size="sm">
          Install
        </Button>
      </CardFooter>
    </Card>
  )
}
