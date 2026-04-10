import type { DigitalHuman } from '@/types'
import { Card, CardContent, CardHeader, CardTitle, CardAction } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Table, TableHeader, TableBody, TableHead, TableRow, TableCell,
} from '@/components/ui/table'
import {
  Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from '@/components/ui/dialog'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Plus, Upload, Link as LinkIcon, HelpCircle } from 'lucide-react'

interface KnowledgeTabProps {
  digitalHuman: DigitalHuman
}

const typeVariant: Record<string, 'default' | 'secondary' | 'outline'> = {
  file: 'secondary',
  url: 'outline',
  faq: 'default',
}

function statusColor(status: string) {
  switch (status) {
    case 'trained': return 'text-green-600 bg-green-50 dark:bg-green-950'
    case 'processing': return 'text-amber-600 bg-amber-50 dark:bg-amber-950'
    case 'error': return 'text-red-600 bg-red-50 dark:bg-red-950'
    default: return ''
  }
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function KnowledgeTab({ digitalHuman }: KnowledgeTabProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Knowledge Sources</CardTitle>
          <CardAction>
            <Dialog>
              <DialogTrigger render={<Button size="sm" />}>
                <Plus className="size-3.5" />
                Add Source
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Add Knowledge Source</DialogTitle>
                  <DialogDescription>
                    Choose how you want to add knowledge to your digital human.
                  </DialogDescription>
                </DialogHeader>
                <Tabs defaultValue="file">
                  <TabsList>
                    <TabsTrigger value="file">
                      <Upload className="size-3.5" />
                      Upload File
                    </TabsTrigger>
                    <TabsTrigger value="url">
                      <LinkIcon className="size-3.5" />
                      Add URL
                    </TabsTrigger>
                    <TabsTrigger value="faq">
                      <HelpCircle className="size-3.5" />
                      Manual FAQ
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="file" className="pt-4 space-y-3">
                    <div className="rounded-lg border border-dashed p-8 text-center">
                      <Upload className="size-8 mx-auto text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground">
                        Drag and drop files here, or click to browse
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        PDF, DOCX, TXT, CSV (max 50MB)
                      </p>
                    </div>
                  </TabsContent>
                  <TabsContent value="url" className="pt-4 space-y-3">
                    <Input placeholder="https://example.com/docs" />
                    <p className="text-xs text-muted-foreground">
                      Enter a URL to crawl and index as knowledge.
                    </p>
                  </TabsContent>
                  <TabsContent value="faq" className="pt-4 space-y-3">
                    <Input placeholder="Question" />
                    <Textarea placeholder="Answer" className="min-h-[100px]" />
                  </TabsContent>
                </Tabs>
                <DialogFooter showCloseButton>
                  <Button>Add</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardAction>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Documents</TableHead>
                <TableHead>Last Updated</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {digitalHuman.knowledgeSources.map((ks) => (
                <TableRow key={ks.id}>
                  <TableCell className="font-medium">{ks.name}</TableCell>
                  <TableCell>
                    <Badge variant={typeVariant[ks.type] ?? 'secondary'}>{ks.type}</Badge>
                  </TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ${statusColor(ks.status)}`}>
                      {ks.status}
                    </span>
                  </TableCell>
                  <TableCell>{ks.docCount}</TableCell>
                  <TableCell className="text-muted-foreground">{formatDate(ks.updatedAt)}</TableCell>
                </TableRow>
              ))}
              {digitalHuman.knowledgeSources.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                    No knowledge sources added yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
