import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Star } from 'lucide-react'
import { mockTemplates } from '@/data/templates'
import { PageTransition } from '@/components/shared/page-transition'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

export default function TemplateDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const template = mockTemplates.find((t) => t.id === id)

  if (!template) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-lg font-semibold">Template not found</p>
        <Button variant="outline" className="mt-4" onClick={() => navigate('/templates')}>
          Back to Templates
        </Button>
      </div>
    )
  }

  return (
    <PageTransition>
      <div className="max-w-2xl space-y-6">
        {/* Back link */}
        <button
          onClick={() => navigate('/templates')}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-4" />
          Back to Templates
        </button>

        {/* Title */}
        <h1 className="text-2xl font-semibold">{template.name}</h1>

        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="secondary">{template.category}</Badge>
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            <Star className="size-4 fill-amber-400 text-amber-400" />
            {template.rating.toFixed(1)}
          </span>
          <span className="text-sm text-muted-foreground">
            {template.useCount.toLocaleString()} uses
          </span>
        </div>

        <Separator />

        {/* Full description */}
        <p className="text-sm leading-relaxed text-muted-foreground">{template.description}</p>

        <Separator />

        {/* Included skills */}
        <div className="space-y-3">
          <h2 className="font-semibold">Included Skills</h2>
          <div className="flex flex-wrap gap-2">
            {template.skills.map((skill) => (
              <Badge key={skill} variant="outline">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Button size="lg" onClick={() => navigate('/digital-humans/new')}>
          Use This Template
        </Button>
      </div>
    </PageTransition>
  )
}
