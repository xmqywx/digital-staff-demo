// Hourly conversation counts for the past 7 days
// Each entry: { day: string, hour: number, count: number }
function generateHourlyConversations() {
  const days = [
    '2026-04-04', '2026-04-05', '2026-04-06', '2026-04-07',
    '2026-04-08', '2026-04-09', '2026-04-10',
  ]
  const data: { day: string; hour: number; count: number }[] = []

  for (const day of days) {
    for (let hour = 0; hour < 24; hour++) {
      let base: number
      if (hour >= 9 && hour <= 17) {
        // Business hours: higher traffic
        base = 25 + Math.floor(Math.sin((hour - 9) / 8 * Math.PI) * 35)
      } else if (hour >= 6 && hour < 9) {
        // Early morning ramp-up
        base = 5 + (hour - 6) * 6
      } else if (hour > 17 && hour <= 21) {
        // Evening wind-down
        base = 20 - (hour - 17) * 4
      } else {
        // Night: minimal traffic
        base = 2 + Math.floor(Math.random() * 3)
      }
      // Add some day-to-day variance
      const dayIndex = days.indexOf(day)
      const dayMultiplier = 0.85 + (dayIndex / days.length) * 0.3
      const noise = Math.floor((Math.random() - 0.5) * 8)
      data.push({
        day,
        hour,
        count: Math.max(0, Math.round(base * dayMultiplier + noise)),
      })
    }
  }
  return data
}

// Daily credit consumption for the past 30 days
function generateDailyCredits() {
  const data: { date: string; credits: number }[] = []
  const baseDate = new Date('2026-03-12')

  for (let i = 0; i < 30; i++) {
    const date = new Date(baseDate)
    date.setDate(date.getDate() + i)
    const dateStr = date.toISOString().split('T')[0]

    // Gradual upward trend with weekly patterns
    const dayOfWeek = date.getDay()
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
    const trendBase = 1200 + i * 15
    const weekendFactor = isWeekend ? 0.4 : 1.0
    const noise = Math.floor((Math.random() - 0.5) * 300)

    data.push({
      date: dateStr,
      credits: Math.round(trendBase * weekendFactor + noise),
    })
  }
  return data
}

export const hourlyConversations = generateHourlyConversations()

export const dailyCredits = generateDailyCredits()

export const modelBreakdown = [
  { model: 'Haiku', credits: 38000 },
  { model: 'Sonnet', credits: 18500 },
  { model: 'GPT-4o', credits: 5200 },
]

export const channelBreakdown = [
  { channel: 'Web', count: 4500 },
  { channel: 'Telegram', count: 3200 },
  { channel: 'WhatsApp', count: 1800 },
  { channel: 'Slack', count: 1400 },
  { channel: 'Discord', count: 620 },
  { channel: 'Email', count: 340 },
  { channel: 'SMS', count: 180 },
]
