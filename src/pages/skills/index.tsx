import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import { mockSkills } from '@/data/skills'
import { PageHeader } from '@/components/shared/page-header'
import { PageTransition } from '@/components/shared/page-transition'
import { SkillCard } from '@/components/skills/skill-card'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'

const ALL_CATEGORIES = ['All', ...Array.from(new Set(mockSkills.map((s) => s.category)))]

export default function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = useMemo(() => {
    return mockSkills.filter((s) => {
      const matchesCategory = activeCategory === 'All' || s.category === activeCategory
      const matchesSearch =
        !searchQuery ||
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.description.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, searchQuery])

  return (
    <PageTransition>
      <div className="space-y-6">
        <PageHeader
          title="Approved Skill Library"
          description="Browse the admin-reviewed skills available for B2B digital humans. Each agent can use up to 10 in the MVP."
        />

        <Tabs value={activeCategory} onValueChange={setActiveCategory}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <TabsList className="flex-wrap h-auto">
              {ALL_CATEGORIES.map((cat) => (
                <TabsTrigger key={cat} value={cat}>
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="relative w-full sm:w-56">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              <Input
                className="pl-8 text-sm"
                placeholder="Search skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {ALL_CATEGORIES.map((cat) => (
            <TabsContent key={cat} value={cat}>
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-16 text-center text-muted-foreground">
                  <p className="text-sm font-medium">No skills found</p>
                  <p className="mt-1 text-xs">Try adjusting your search or filters.</p>
                </div>
              ) : (
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filtered.map((skill) => (
                    <SkillCard key={skill.id} skill={skill} />
                  ))}
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </PageTransition>
  )
}
