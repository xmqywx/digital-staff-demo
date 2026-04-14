import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Check, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const plans = [
  {
    name: 'Starter',
    monthlyPrice: 99,
    annualPrice: 79,
    description: 'For small B2B teams launching their first digital human',
    cta: 'Start Setup',
    ctaVariant: 'outline' as const,
    highlighted: false,
    features: [
      '2 Digital Humans',
      'Telegram channel support',
      'Approved skill library',
      'Usage dashboard',
      'Email support',
    ],
  },
  {
    name: 'Growth',
    monthlyPrice: 299,
    annualPrice: 249,
    description: 'For teams running live customer or operations workflows',
    cta: 'Book Launch Plan',
    ctaVariant: 'default' as const,
    highlighted: true,
    features: [
      '10 Digital Humans',
      'Telegram + WhatsApp',
      'Subscription + usage billing',
      'Conversation archive',
      'Security policy controls',
      'Priority support',
      'Launch assistance',
    ],
  },
  {
    name: 'Enterprise',
    monthlyPrice: -1,
    annualPrice: -1,
    description: 'For enterprise deployments with custom rollout needs',
    cta: 'Contact Sales',
    ctaVariant: 'outline' as const,
    highlighted: false,
    features: [
      'Custom rollout scope',
      'Dedicated security review',
      'Private deployment planning',
      'Finance and procurement support',
      'Dedicated support',
      'SLA options',
    ],
  },
]

const faqs = [
  {
    question: 'How does billing work?',
    answer:
      'The product uses a base subscription plus usage-based billing. Workspace owners can monitor usage as a percentage of their monthly budget and handle payment details through Stripe.',
  },
  {
    question: 'Which channels are supported in the MVP?',
    answer:
      'Telegram and WhatsApp are the two channels prioritized for launch. WeChat is being evaluated, but it is not part of the initial committed scope yet.',
  },
  {
    question: 'Can end users create their own agents?',
    answer:
      'Not in the MVP. The first release is aimed at B-end workspace teams that create, configure, and operate digital humans internally.',
  },
  {
    question: 'Can I upload a knowledge base right away?',
    answer:
      'Knowledge upload is intentionally deferred from the first release. The initial product focuses on creation, skills, channels, conversations, and billing.',
  },
  {
    question: 'Do you support refunds and complex plan changes?',
    answer:
      'The MVP keeps billing flows simple. Stripe manages payment methods, and special billing cases are expected to be handled with support rather than complex self-serve flows.',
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
              Pricing for the B2B MVP
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Subscription plans with usage-based billing and Stripe-managed payments.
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
                        Recommended for Launch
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
