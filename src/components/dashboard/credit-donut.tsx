import { PieChart, Pie, Cell, Legend, ResponsiveContainer, Tooltip } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { modelBreakdown } from '@/data/analytics'
import { formatNumber } from '@/lib/utils'

const COLORS: Record<string, string> = {
  Haiku: '#16a34a',
  Sonnet: '#2563eb',
  'GPT-4o': '#8b5cf6',
}

export function CreditDonut() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Credit Usage by Model</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={modelBreakdown}
              cx="50%"
              cy="45%"
              innerRadius={60}
              outerRadius={90}
              dataKey="credits"
              nameKey="model"
              paddingAngle={3}
              strokeWidth={0}
            >
              {modelBreakdown.map((entry) => (
                <Cell key={entry.model} fill={COLORS[entry.model] ?? '#94a3b8'} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => formatNumber(value as number)}
              contentStyle={{
                backgroundColor: 'var(--color-card)',
                border: '1px solid var(--color-border)',
                borderRadius: 8,
                fontSize: 13,
              }}
            />
            <Legend
              verticalAlign="bottom"
              iconType="circle"
              iconSize={8}
              formatter={(value: string) => (
                <span className="text-xs text-foreground">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
