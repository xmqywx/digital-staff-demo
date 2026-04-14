import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Bot, Link2, Rocket, Headphones, Megaphone, Building2, ShieldCheck, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' as const },
  transition: { duration: 0.4, ease: 'easeOut' as const },
}

const stats = [
  { value: '2', label: 'MVP Channels' },
  { value: '10', label: 'Skills per Digital Human' },
  { value: 'B2B', label: 'Launch Focus' },
  { value: 'Stripe', label: 'Billing Stack' },
]

const steps = [
  {
    icon: Bot,
    title: 'Create',
    description: 'Define the digital human identity, operating style, and approved skills for a business workflow.',
  },
  {
    icon: Link2,
    title: 'Connect',
    description: 'Guide the workspace owner through Telegram or WhatsApp setup before launch.',
  },
  {
    icon: Rocket,
    title: 'Deploy',
    description: 'Start or stop the runtime from the workspace and monitor conversations in one place.',
  },
]

const useCases = [
  {
    icon: Headphones,
    title: 'Customer Support',
    description: 'Handle customer conversations with permanent session history and human handoff.',
  },
  {
    icon: Megaphone,
    title: 'Marketing Ops',
    description: 'Run campaign drafting, publishing workflows, and brand-safe outreach.',
  },
  {
    icon: ShieldCheck,
    title: 'Internal Copilots',
    description: 'Give business teams guided agents with explicit permission controls.',
  },
  {
    icon: Building2,
    title: 'Enterprise Services',
    description: 'Launch department-specific digital staff without exposing the product to end users.',
  },
]

const socialStats = [
  { value: 'Workspace-first', label: 'Configuration Model' },
  { value: 'S3-backed', label: 'Template & Skill Storage' },
  { value: 'ZeroCloud', label: 'Runtime Engine' },
]

export default function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <motion.div
            className="flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' as const }}
          >
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              Build B2B Digital Humans
              <br />
              That Ship Fast
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              Create, configure, and launch business-facing digital humans with approved skills,
              Telegram and WhatsApp delivery, and usage-based billing.
            </p>
            <div className="mt-10 flex items-center gap-4">
              <Link to="/register">
                <Button size="lg">
                  Start Workspace Setup
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </Link>
              <Link to="/pricing">
                <Button variant="outline" size="lg">
                  View Pricing
                </Button>
              </Link>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              MVP currently focuses on B-end workspace teams
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y bg-neutral-50 py-8 dark:bg-neutral-900/50">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            className="grid grid-cols-2 gap-8 md:grid-cols-4"
            {...fadeInUp}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div className="text-center" {...fadeInUp}>
            <h2 className="text-3xl font-bold tracking-tight">How It Works</h2>
            <p className="mt-3 text-muted-foreground">
              A narrower first release built for reliable delivery
            </p>
          </motion.div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, ease: 'easeOut' as const, delay: i * 0.1 }}
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-neutral-100 dark:bg-neutral-800">
                  <step.icon className="size-6 text-foreground" />
                </div>
                <div className="mt-3 text-sm font-medium text-muted-foreground">
                  Step {i + 1}
                </div>
                <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="border-t bg-neutral-50/50 py-20 md:py-28 dark:bg-neutral-900/30">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div className="text-center" {...fadeInUp}>
            <h2 className="text-3xl font-bold tracking-tight">Built for Business Workflows</h2>
            <p className="mt-3 text-muted-foreground">
              Start with the highest-value B2B use cases and expand after launch
            </p>
          </motion.div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {useCases.map((useCase, i) => (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, ease: 'easeOut' as const, delay: i * 0.08 }}
              >
                <Card className="h-full transition-shadow hover:shadow-md">
                  <CardContent>
                    <div className="flex size-10 items-center justify-center rounded-lg bg-neutral-100 dark:bg-neutral-800">
                      <useCase.icon className="size-5 text-foreground" />
                    </div>
                    <h3 className="mt-4 font-semibold">{useCase.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{useCase.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div className="text-center" {...fadeInUp}>
            <h2 className="text-3xl font-bold tracking-tight">Designed for the MVP decisions already made</h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {socialStats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-neutral-900 py-16 text-white dark:bg-neutral-950">
        <motion.div
          className="mx-auto max-w-6xl px-6 text-center"
          {...fadeInUp}
        >
          <h2 className="text-3xl font-bold tracking-tight">
            Ready to launch your first business digital human?
          </h2>
          <div className="mt-8">
            <Link to="/register">
              <Button
                size="lg"
                className="bg-white text-neutral-900 hover:bg-neutral-100"
              >
                Create Workspace
                <ArrowRight data-icon="inline-end" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
