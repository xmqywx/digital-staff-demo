import { useNavigate } from 'react-router-dom'
import { Check } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    highlight: false,
    features: [
      '2 Digital Humans',
      '500 messages/day',
      '5,000 credits/month',
      'Haiku model only',
      '1 channel',
    ],
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/month',
    highlight: true,
    features: [
      '10 Digital Humans',
      '5,000 messages/day',
      '50,000 credits/month',
      'All AI models',
      '5 channels',
      'API + MCP access',
      'Human-in-the-Loop',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    highlight: false,
    features: [
      'Unlimited Digital Humans',
      'Unlimited messages',
      'Custom credits',
      'All AI models',
      'Unlimited channels',
      'Dedicated CSM',
      '99.9% SLA',
    ],
  },
]

export default function OnboardingPlanPage() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <div className="w-full max-w-4xl space-y-8 text-center">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            Choose Your Plan
          </h1>
          <p className="text-muted-foreground">
            Start free and upgrade as you grow.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`cursor-pointer text-left transition-colors hover:border-primary/50 ${
                plan.highlight ? 'border-primary ring-2 ring-primary/20' : ''
              }`}
              onClick={() => navigate('/onboarding/done')}
            >
              <CardHeader>
                <CardTitle className="text-lg">{plan.name}</CardTitle>
                <p className="text-3xl font-bold">
                  {plan.price}
                  {plan.period && (
                    <span className="text-base font-normal text-muted-foreground">
                      {plan.period}
                    </span>
                  )}
                </p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="size-4 shrink-0 text-green-500" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  className="mt-6 w-full"
                  variant={plan.highlight ? 'default' : 'outline'}
                >
                  {plan.name === 'Enterprise' ? 'Contact Sales' : `Choose ${plan.name}`}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
