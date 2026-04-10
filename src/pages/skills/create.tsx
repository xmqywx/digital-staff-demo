import { useState } from 'react'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'

const categories = [
  'Research',
  'Communication',
  'Productivity',
  'Development',
  'Support',
  'Marketing',
  'Language',
  'Other',
]

export default function CreateSkillPage() {
  const [skillName, setSkillName] = useState('')
  const [version, setVersion] = useState('1.0.0')
  const [description, setDescription] = useState('')
  const [author, setAuthor] = useState('')
  const [category, setCategory] = useState('Other')
  const [skillMd, setSkillMd] = useState('')

  return (
    <PageTransition>
      <PageHeader title="Create Custom Skill" />

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Left: Form */}
        <Card>
          <CardHeader>
            <CardTitle>Skill Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium" htmlFor="skill-name">
                Skill Name
              </label>
              <Input
                id="skill-name"
                placeholder="e.g. Invoice Parser"
                value={skillName}
                onChange={(e) => setSkillName(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium" htmlFor="skill-version">
                Version
              </label>
              <Input
                id="skill-version"
                value={version}
                onChange={(e) => setVersion(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium" htmlFor="skill-desc">
                Description
              </label>
              <Textarea
                id="skill-desc"
                placeholder="Describe what this skill does..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium" htmlFor="skill-author">
                Author
              </label>
              <Input
                id="skill-author"
                placeholder="Your name or organization"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium">Category</label>
              <Select value={category} onValueChange={(v) => v && setCategory(v)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Right: Markdown editor */}
        <Card>
          <CardHeader>
            <CardTitle>Skill Instructions (SKILL.md)</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              className="min-h-[360px] font-mono text-sm"
              placeholder="Define how this skill should behave..."
              value={skillMd}
              onChange={(e) => setSkillMd(e.target.value)}
            />
          </CardContent>
        </Card>
      </div>

      {/* Bottom actions */}
      <div className="mt-6 flex items-center gap-3">
        <Button variant="outline">Test Skill</Button>
        <Button>Publish</Button>
      </div>
    </PageTransition>
  )
}
