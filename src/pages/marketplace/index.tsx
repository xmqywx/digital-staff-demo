import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  Search,
  Star,
  Zap,
  Headphones,
  Scale,
  GraduationCap,
  Wrench,
  Building2,
  TrendingUp,
  User,
  HeartPulse,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { marketplaceItems, marketplaceCategories, type MarketplaceItem } from '@/data/marketplace'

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

function getCategoryIcon(category: string) {
  return categoryIcons[category] || Zap
}

function MarketplaceCard({ item, index }: { item: MarketplaceItem; index: number }) {
  const Icon = getCategoryIcon(item.category)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' as const, delay: index * 0.05 }}
    >
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardContent className="flex h-full flex-col">
          <div className="flex items-start justify-between">
            <div className="flex size-10 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800">
              <Icon className="size-5 text-foreground" />
            </div>
            {item.featured && <Badge variant="secondary">Featured</Badge>}
          </div>
          <div className="mt-4">
            <h3 className="font-semibold">{item.name}</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">by {item.author}</p>
          </div>
          <p className="mt-3 flex-1 text-sm text-muted-foreground leading-relaxed">
            {item.description}
          </p>
          <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
            <span>Skills: {item.skillCount}</span>
            <span>Channels: {item.channelCount}</span>
            <span className="flex items-center gap-0.5">
              <Star className="size-3 fill-current text-amber-500" />
              {item.rating}
            </span>
          </div>
          <div className="mt-4 flex items-center justify-between border-t pt-4">
            <span className="text-sm font-semibold">
              {item.price === 'Free' ? 'Free' : `${item.price} per channel`}
            </span>
            <div className="flex items-center gap-2">
              <Link to={`/marketplace/${item.id}`}>
                <Button variant="outline" size="xs">View Details</Button>
              </Link>
              <Button size="xs">Try Demo</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default function MarketplacePage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredItems = useMemo(() => {
    return marketplaceItems.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory
      const matchesSearch =
        searchQuery === '' ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, searchQuery])

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' as const }}
      >
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Digital Human Marketplace
        </h1>
        <p className="mt-2 text-muted-foreground">
          Discover pre-built digital humans ready to deploy
        </p>
      </motion.div>

      {/* Filter bar */}
      <motion.div
        className="mt-8 space-y-4"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' as const, delay: 0.1 }}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1">
            {marketplaceCategories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? 'secondary' : 'ghost'}
                size="xs"
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search marketplace..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8"
            />
          </div>
        </div>
      </motion.div>

      {/* Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, index) => (
          <MarketplaceCard key={item.id} item={item} index={index} />
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-muted-foreground">No digital humans found matching your criteria.</p>
        </div>
      )}
    </div>
  )
}
