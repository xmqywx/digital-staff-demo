import { useParams, Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  ArrowLeft,
  Star,
  Check,
  Users,
  Headphones,
  Scale,
  GraduationCap,
  Wrench,
  Building2,
  TrendingUp,
  User,
  HeartPulse,
  Zap,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { marketplaceItems } from '@/data/marketplace'
import { CHANNEL_CONFIG } from '@/lib/constants'
import type { ChannelType } from '@/types'

const categoryIcons: Record<string, typeof Headphones> = {
  'Customer Service': Headphones,
  'Legal': Scale,
  'Education': GraduationCap,
  'Tech Support': Wrench,
  'HR': Building2,
  'Sales': TrendingUp,
  'Personal': User,
  'Healthcare': HeartPulse,
}

const featureList = [
  'Instant deployment',
  'All included skills pre-configured',
  'Regular updates and improvements',
  'Priority channel support',
  'Custom persona adjustments',
]

export default function MarketplaceDetailPage() {
  const { id } = useParams<{ id: string }>()
  const item = marketplaceItems.find((m) => m.id === id)

  if (!item) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h1 className="text-2xl font-bold">Not Found</h1>
        <p className="mt-2 text-muted-foreground">This marketplace item does not exist.</p>
        <Link to="/marketplace" className="mt-6 inline-block">
          <Button variant="outline">Back to Marketplace</Button>
        </Link>
      </div>
    )
  }

  const Icon = categoryIcons[item.category] || Zap

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' as const }}
      >
        {/* Back link */}
        <Link
          to="/marketplace"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          Back to Marketplace
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-3">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-center gap-3">
                <div className="flex size-12 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800">
                  <Icon className="size-6 text-foreground" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-3xl font-bold">{item.name}</h1>
                    <Badge variant="secondary">{item.category}</Badge>
                  </div>
                  <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
                    <span>by {item.author}</span>
                    <span className="flex items-center gap-0.5">
                      <Star className="size-3.5 fill-current text-amber-500" />
                      {item.rating}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Full description */}
            <div className="space-y-4">
              {item.fullDescription.split('\n\n').map((paragraph, i) => (
                <p key={i} className="text-sm leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Included Skills */}
            <div>
              <h2 className="text-lg font-semibold">Included Skills</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.skills.map((skill) => (
                  <Badge key={skill} variant="outline">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Supported Channels */}
            <div>
              <h2 className="text-lg font-semibold">Supported Channels</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.channels.map((channel) => {
                  const config = CHANNEL_CONFIG[channel as ChannelType]
                  return (
                    <Badge key={channel} variant="outline">
                      {config?.label || channel}
                    </Badge>
                  )
                })}
              </div>
            </div>

            {/* How It Works */}
            <div>
              <h2 className="text-lg font-semibold">How It Works</h2>
              <div className="mt-4 space-y-4">
                {[
                  'Subscribe and add the digital human to your workspace in one click.',
                  'Configure channels, persona details, and connect your knowledge sources.',
                  'Deploy to your chosen channels and start handling conversations immediately.',
                ].map((step, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-xs font-semibold dark:bg-neutral-800">
                      {i + 1}
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground pt-0.5">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column — Price card */}
          <div>
            <div className="sticky top-20">
              <Card>
                <CardContent className="space-y-6">
                  <div>
                    <div className="text-3xl font-bold">
                      {item.price === 'Free' ? 'Free' : item.price}
                    </div>
                    {item.price !== 'Free' && (
                      <p className="mt-0.5 text-xs text-muted-foreground">per channel, billed monthly</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Button className="w-full" size="lg">
                      {item.price === 'Free' ? 'Get Started' : 'Subscribe'}
                    </Button>
                    <Button variant="outline" className="w-full" size="lg">
                      Try Demo
                    </Button>
                  </div>

                  <div className="space-y-3 border-t pt-4">
                    {featureList.map((feature) => (
                      <div key={feature} className="flex items-start gap-2">
                        <Check className="mt-0.5 size-3.5 shrink-0 text-green-600" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-center gap-1.5 border-t pt-4 text-xs text-muted-foreground">
                    <Users className="size-3" />
                    Trusted by {item.users.toLocaleString()} users
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
