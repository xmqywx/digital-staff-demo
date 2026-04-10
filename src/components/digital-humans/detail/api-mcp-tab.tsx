import { useState } from 'react'
import { Copy, Plus } from 'lucide-react'
import { toast } from 'sonner'
import type { DigitalHuman } from '@/types'
import { Card, CardContent, CardHeader, CardTitle, CardAction } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import {
  Table, TableHeader, TableBody, TableHead, TableRow, TableCell,
} from '@/components/ui/table'

interface ApiMcpTabProps {
  digitalHuman: DigitalHuman
}

function CodeBlock({ children }: { children: string }) {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(children).then(() => {
      toast.success('Copied to clipboard')
    })
  }

  return (
    <div className="relative group">
      <pre className="bg-neutral-950 text-neutral-50 p-4 rounded-lg font-mono text-sm overflow-x-auto">
        <code>{children}</code>
      </pre>
      <Button
        variant="ghost"
        size="icon-xs"
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-neutral-400 hover:text-neutral-50"
        onClick={copyToClipboard}
      >
        <Copy />
      </Button>
    </div>
  )
}

const mockApiKeys = [
  { id: 'key-1', prefix: 'dsk_abc...xyz', created: '2026-03-15', lastUsed: '2026-04-10' },
  { id: 'key-2', prefix: 'dsk_def...uvw', created: '2026-04-01', lastUsed: '2026-04-09' },
]

export function ApiMcpTab({ digitalHuman }: ApiMcpTabProps) {
  const [mcpEnabled, setMcpEnabled] = useState(digitalHuman.mcpEnabled)

  const endpoint = `https://api.digitalstaff.ai/v1/agents/${digitalHuman.id}/chat`
  const mcpEndpoint = `https://api.digitalstaff.ai/mcp/acme/${digitalHuman.slug}/sse`

  const curlSnippet = `curl -X POST ${endpoint} \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: dsk_xxx" \\
  -d '{"message": "Hello"}'`

  const tsSnippet = `const client = new DigitalStaffClient({
  apiKey: 'dsk_xxx'
});

const response = await client.agents.chat('${digitalHuman.id}', {
  message: 'Hello'
});`

  const pySnippet = `from digitalstaff import Client

client = Client(api_key="dsk_xxx")

response = client.agents.chat(
    agent_id="${digitalHuman.id}",
    message="Hello"
)`

  const claudeDesktopConfig = `{
  "mcpServers": {
    "${digitalHuman.slug}": {
      "url": "${mcpEndpoint}"
    }
  }
}`

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>REST API</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm font-medium">Endpoint</p>
            <CodeBlock>{endpoint}</CodeBlock>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium">Code Snippets</p>
            <Tabs defaultValue="curl">
              <TabsList>
                <TabsTrigger value="curl">cURL</TabsTrigger>
                <TabsTrigger value="typescript">TypeScript</TabsTrigger>
                <TabsTrigger value="python">Python</TabsTrigger>
              </TabsList>
              <TabsContent value="curl" className="pt-4">
                <CodeBlock>{curlSnippet}</CodeBlock>
              </TabsContent>
              <TabsContent value="typescript" className="pt-4">
                <CodeBlock>{tsSnippet}</CodeBlock>
              </TabsContent>
              <TabsContent value="python" className="pt-4">
                <CodeBlock>{pySnippet}</CodeBlock>
              </TabsContent>
            </Tabs>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>MCP Protocol</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Enable MCP Exposure</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Allow this digital human to be accessed via the MCP protocol.
              </p>
            </div>
            <Switch
              checked={mcpEnabled}
              onCheckedChange={setMcpEnabled}
            />
          </div>

          {mcpEnabled && (
            <>
              <Separator />
              <div className="space-y-2">
                <p className="text-sm font-medium">MCP Endpoint</p>
                <CodeBlock>{mcpEndpoint}</CodeBlock>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Claude Desktop Configuration</p>
                <CodeBlock>{claudeDesktopConfig}</CodeBlock>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>API Keys</CardTitle>
          <CardAction>
            <Button size="sm" variant="outline">
              <Plus className="size-3.5" />
              Generate New Key
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Key</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Last Used</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockApiKeys.map((key) => (
                <TableRow key={key.id}>
                  <TableCell className="font-mono text-sm">{key.prefix}</TableCell>
                  <TableCell className="text-muted-foreground">{key.created}</TableCell>
                  <TableCell className="text-muted-foreground">{key.lastUsed}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
