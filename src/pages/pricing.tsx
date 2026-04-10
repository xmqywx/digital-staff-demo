import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Check, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const plans = [
  {
    name: 'Free',
    monthlyPrice: 0,
    annualPrice: 0,
    description: 'Get started with the basics',
    cta: 'Get Started',
    ctaVariant: 'outline' as const,
    highlighted: false,
    features: [
      '1 Digital Human',
      '100 messages/day',
      'Web Chat only',
      'Basic model',
      'Community support',
    ],
  },
  {
    name: 'Pro',
    monthlyPrice: 29,
    annualPrice: 23,
    description: 'For growing teams and power users',
    cta: 'Start Free Trial',
    ctaVariant: 'default' as const,
    highlighted: true,
    features: [
      '10 Digital Humans',
      '5,000 messages/day',
      '50,000 AI Credits/mo',
      '5 Channels',
      'API + MCP Access',
      'HITL Approvals',
      'Custom Skills',
      'Priority support',
    ],
  },
  {
    name: 'Enterprise',
    monthlyPrice: -1,
    annualPrice: -1,
    description: 'For organizations at scale',
    cta: 'Contact Sales',
    ctaVariant: 'outline' as const,
    highlighted: false,
    features: [
      'Unlimited everything',
      'All models + BYOK',
      'All 15+ Channels',
      'SSO/SAML',
      'Audit Logs',
      'Dedicated support',
      'SLA guarantee',
    ],
  },
]

const faqs = [
  {
    question: 'What are AI Credits?',
    answer:
      'AI Credits are the units used to measure AI model usage. Different models consume different amounts of credits per message. For example, a simple response from a basic model might cost 1 credit, while a complex response from an advanced model might cost 10 credits. Your plan includes a monthly credit allowance.',
  },
  {
    question: 'Can I change plans anytime?',
    answer:
      'Yes, you can upgrade or downgrade your plan at any time. When upgrading, you get immediate access to the new features and the price difference is prorated. When downgrading, the change takes effect at the start of your next billing cycle.',
  },
  {
    question: 'What channels are supported?',
    answer:
      'We support 15+ channels including Telegram, Slack, Discord, WhatsApp, WeChat, Lark, LINE, Email, SMS, DingTalk, and Web Chat. New channels are added regularly based on customer demand.',
  },
  {
    question: 'Do you offer a free trial?',
    answer:
      'Yes, the Pro plan includes a 14-day free trial with full access to all Pro features. No credit card is required to start your trial. You can downgrade to the Free plan at any time if you decide not to continue.',
  },
  {
    question: 'What happens when I run out of credits?',
    answer:
      'When you exhaust your monthly AI Credits, your digital humans will continue to operate but responses will be queued until credits reset at the start of your next billing cycle. You can also purchase additional credit packs at any time to avoid interruption.',
  },
]

export default function PricingPage() {
  const [annual, setAnnual] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div>
      {/* Header */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' as const }}
          >
            <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
              Simple, Transparent Pricing
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Start free, upgrade when you need more.
            </p>

            {/* Toggle */}
            <div className="mt-8 inline-flex items-center gap-3 rounded-full bg-muted p-1">
              <button
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  !annual ? 'bg-background shadow-sm' : 'text-muted-foreground'
                }`}
                onClick={() => setAnnual(false)}
              >
                Monthly
              </button>
              <button
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  annual ? 'bg-background shadow-sm' : 'text-muted-foreground'
                }`}
                onClick={() => setAnnual(true)}
              >
                Annual
                <span className="ml-1.5 text-xs text-green-600 font-semibold">-20%</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Plans */}
      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' as const, delay: i * 0.1 }}
              >
                <Card
                  className={`relative h-full ${
                    plan.highlighted
                      ? 'ring-2 ring-foreground'
                      : ''
                  }`}
                >
                  {plan.highlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="rounded-full bg-foreground px-3 py-0.5 text-xs font-medium text-background">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <CardContent className="flex h-full flex-col pt-2">
                    <div>
                      <h3 className="text-lg font-semibold">{plan.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
                    </div>
                    <div className="mt-6">
                      {plan.monthlyPrice === -1 ? (
                        <div className="text-3xl font-bold">Custom</div>
                      ) : (
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl font-bold">
                            ${annual ? plan.annualPrice : plan.monthlyPrice}
                          </span>
                          {plan.monthlyPrice > 0 && (
                            <span className="text-sm text-muted-foreground">/mo</span>
                          )}
                        </div>
                      )}
                      {annual && plan.monthlyPrice > 0 && (
                        <p className="mt-1 text-xs text-muted-foreground">
                          billed annually (${plan.annualPrice * 12}/yr)
                        </p>
                      )}
                    </div>
                    <div className="mt-6">
                      <Link to={plan.name === 'Enterprise' ? '#' : '/register'}>
                        <Button
                          variant={plan.ctaVariant}
                          className="w-full"
                          size="lg"
                        >
                          {plan.cta}
                        </Button>
                      </Link>
                    </div>
                    <div className="mt-8 flex-1 space-y-3 border-t pt-6">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-2">
                          <Check className="mt-0.5 size-3.5 shrink-0 text-green-600" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t bg-neutral-50/50 py-20 dark:bg-neutral-900/30">
        <div className="mx-auto max-w-2xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, ease: 'easeOut' as const }}
          >
            <h2 className="text-center text-2xl font-bold tracking-tight">
              Frequently Asked Questions
            </h2>
            <div className="mt-10 space-y-2">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="rounded-lg border bg-background"
                >
                  <button
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    {faq.question}
                    <ChevronDown
                      className={`size-4 shrink-0 text-muted-foreground transition-transform ${
                        openFaq === i ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === i && (
                    <div className="px-4 pb-4">
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
