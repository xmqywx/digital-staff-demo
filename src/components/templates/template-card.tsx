import { useNavigate } from 'react-router-dom'
import {
  Bot,
  Scale,
  GraduationCap,
  Code,
  Users,
  TrendingUp,
  User,
  Heart,
  Star,
} from 'lucide-react'
import type { Template } from '@/types'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface TemplateCardProps {
  template: Template
}

function getCategoryIcon(category: string) {
  switch (category) {
    case 'Support':
      return Bot
    case 'Professional':
      return Scale
    case 'Education':
      return GraduationCap
    case 'Tech':
      return Code
    case 'Human Resources':
      return Users
    case 'Sales':
      return TrendingUp
    case 'Productivity':
      return User
    case 'Healthcare':
      return Heart
    default:
      return User
  }
}

export function TemplateCard({ template }: TemplateCardProps) {
  const navigate = useNavigate()
  const Icon = getCategoryIcon(template.category)

  return (
    <Card className="flex flex-col overflow-hidden hover:shadow-md transition-shadow">
      {/* Image area */}
      <div className="h-32 bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center rounded-t-lg shrink-0">
        <Icon className="size-12 text-neutral-400" />
      </div>

      <CardContent className="flex flex-col gap-2 pt-4 flex-1">
        {/* Name */}
        <p className="font-medium">{template.name}</p>

        {/* Category badge */}
        <Badge variant="secondary" className="w-fit">{template.category}</Badge>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2">{template.description}</p>
      </CardContent>

      <CardFooter className="flex flex-col gap-3">
        {/* Stats row */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground w-full">
          <span className="flex items-center gap-1">
            <Star className="size-3 fill-amber-400 text-amber-400" />
            {template.rating.toFixed(1)}
          </span>
          <span>{template.useCount.toLocaleString()} uses</span>
          <span>{template.skillCount} skills</span>
        </div>

        {/* CTA */}
        <Button
          variant="outline"
          className="w-full"
          onClick={() => navigate('/digital-humans/new')}
        >
          Use Template
        </Button>
      </CardFooter>
    </Card>
  )
}
