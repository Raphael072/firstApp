import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Menu,
  X,
  ShieldCheck,
  BarChart3,
  Sparkles,
  Workflow,
  Users,
  Layers3,
  Linkedin,
  Twitter,
  Youtube,
} from 'lucide-react'

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Resources', href: '#resources' },
  { label: 'Contact', href: '#contact' },
]

const features = [
  {
    icon: ShieldCheck,
    title: 'Enterprise Security',
    description: 'SOC 2 Type II compliant architecture with continuous monitoring.',
  },
  {
    icon: BarChart3,
    title: 'Real-time Analytics',
    description: 'Unified dashboards with predictive insights and granular KPIs.',
  },
  {
    icon: Workflow,
    title: 'Intelligent Automation',
    description: 'Drag-and-drop workflow builder that removes repetitive tasks.',
  },
  {
    icon: Users,
    title: 'Collaboration Layer',
    description: 'Shared workspaces, approvals, and comments built for global teams.',
  },
  {
    icon: Layers3,
    title: 'Open Ecosystem',
    description: 'Secure APIs and 70+ enterprise integrations to fit your stack.',
  },
  {
    icon: Sparkles,
    title: 'AI Recommendations',
    description: 'Guided playbooks and suggestions to accelerate every decision.',
  },
]

const testimonials = [
  {
    quote:
      'Nimbus transformed how our ops and finance teams collaborate. We increased automation coverage by 63% in one quarter.',
    name: 'Alex Morgan',
    role: 'VP Operations',
    company: 'Northwind Logistics',
  },
  {
    quote:
      'The visibility and control we get from the unified analytics layer is unmatched. It feels purpose-built for enterprise teams.',
    name: 'Priya Patel',
    role: 'Head of Strategy',
    company: 'Ardent Capital',
  },
]

const pricingPlans = [
  {
    name: 'Starter',
    price: '$49',
    period: '/seat · month',
    description: 'Launch quickly with automation templates and core analytics.',
    features: ['Up to 25 seats', 'Workflow builder', 'Standard analytics', 'Email support'],
    cta: 'Start Free',
    highlighted: false,
  },
  {
    name: 'Professional',
    price: '$129',
    period: '/seat · month',
    description: 'Scale workflows with advanced insights and collaboration.',
    features: [
      'Unlimited seats',
      'Predictive analytics',
      'Team workspaces',
      'Priority support',
    ],
    cta: 'Book Demo',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Let’s talk',
    period: '',
    description: 'Tailored deployment with white-glove onboarding and SLAs.',
    features: ['Dedicated CSM', 'Custom integrations', 'Private cloud', '24/7 support'],
    cta: 'Contact Sales',
    highlighted: false,
  },
]

const logos = ['Segment', 'Netlify', 'Amplitude', 'Mercury', 'Vercel', 'Intercom']

const footerGroups = [
  {
    title: 'Product',
    links: ['Platform', 'Automation', 'Analytics', 'Security'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Press', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Blog', 'Webinars', 'Help Center', 'Status'],
  },
]

const stats = [
  { value: '212%', label: 'Avg. automation ROI' },
  { value: '14 days', label: 'Time to onboard' },
  { value: '4.8/5', label: 'Enterprise CSAT' },
]

const Container = ({ className = '', children }) => (
  <div className={`mx-auto w-full max-w-6xl px-6 ${className}`}>{children}</div>
)

const Section = ({ id, className = '', children }) => (
  <section id={id} className={`py-20 sm:py-24 ${className}`}>
    {children}
  </section>
)

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut' },
  viewport: { once: true, amount: 0.3 },
}

const Navbar = ({ isDarkMode, toggleDarkMode }) => {
  const [open, setOpen] = useState(false)

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur xl:border-slate-200 dark:border-white/10 dark:bg-slate-950/80"
    >
      <Container className="flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-brand to-sky-400 text-white shadow-card">
            N
          </div>
          <div>
            <p className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
              NimbusOS
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Operate smarter</p>
          </div>
        </div>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={toggleDarkMode}
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-brand hover:text-brand dark:border-white/10 dark:text-white"
          >
            {isDarkMode ? 'Light' : 'Dark'} mode
          </button>
          <a
            href="#contact"
            className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white shadow-card transition hover:bg-brand-dark"
          >
            Book Demo
          </a>
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <button
            onClick={toggleDarkMode}
            className="rounded-full border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-brand hover:text-brand dark:border-white/10 dark:text-white"
          >
            {isDarkMode ? 'Light' : 'Dark'}
          </button>
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="rounded-full border border-slate-200 p-2 text-slate-700 dark:border-white/10 dark:text-white"
            aria-label="Toggle Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {open && (
        <div className="border-t border-slate-200 bg-white/95 px-6 py-4 dark:border-white/10 dark:bg-slate-950/95 lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-base font-medium text-slate-700 dark:text-slate-200"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-brand px-5 py-3 text-center text-sm font-semibold text-white shadow-card"
              onClick={() => setOpen(false)}
            >
              Book Demo
            </a>
          </div>
        </div>
      )}
    </motion.header>
  )
}

const Hero = () => (
  <Section id="hero" className="pt-16">
    <Container>
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div {...fadeUp}>
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3 py-1 text-xs font-medium text-slate-500 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
            Enterprise SaaS · Modern Ops Platform
          </div>
          <h1 className="mt-6 text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Orchestrate operations with a unified, intelligent control center.
          </h1>
          <p className="mt-6 text-lg text-slate-600 dark:text-slate-300">
            Nimbus consolidates workflows, analytics, and automation into a single platform so
            teams can make faster, smarter decisions without switching tools.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-full bg-brand px-8 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-card transition hover:bg-brand-dark"
            >
              Book a Demo
            </a>
            <a
              href="#pricing"
              className="rounded-full border border-slate-300 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-slate-700 transition hover:border-brand hover:text-brand dark:border-white/20 dark:text-white"
            >
              Try Free Trial
            </a>
          </div>
          <div className="mt-10 grid gap-6 rounded-2xl border border-slate-100 bg-white/80 p-6 shadow-lg dark:border-white/10 dark:bg-white/5 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <p className="text-3xl font-semibold text-slate-900 dark:text-white">{stat.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true, amount: 0.4 }}
          className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-slate-900"
        >
          <div className="absolute inset-6 rounded-[36px] bg-gradient-to-br from-brand/20 via-sky-200/30 to-transparent blur-3xl dark:from-brand/30 dark:via-slate-800" />
          <div className="relative space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase text-slate-400">Automation score</p>
                <p className="text-3xl font-semibold text-slate-900 dark:text-white">96%</p>
              </div>
              <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600 dark:bg-white/5 dark:text-slate-200">
                +14% MoM
              </div>
            </div>
            <div className="grid gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">Runbooks</p>
                <p className="text-2xl font-semibold text-slate-900 dark:text-white">128</p>
                <p className="text-xs text-emerald-500">+18 new this week</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">Signals</p>
                <p className="text-2xl font-semibold text-slate-900 dark:text-white">7.4K</p>
                <p className="text-xs text-sky-500">Live anomaly alerts</p>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white shadow-card dark:border-white/10">
              <p className="text-sm uppercase tracking-[0.2em] text-white/60">Command Center</p>
              <p className="mt-3 text-3xl font-semibold">Workflow Run · Q4 Planning</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                <li>• Sync systems · Salesforce, NetSuite, Snowflake</li>
                <li>• Trigger automation · Scenario modeling</li>
                <li>• Notify stakeholders · Finance & RevOps</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </Container>
  </Section>
)

const TrustedBy = () => (
  <Section className="py-12">
    <Container>
      <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
        Trusted by modern enterprise teams
      </p>
      <div className="mt-8 grid grid-cols-2 gap-6 text-center text-slate-400 sm:grid-cols-3 lg:grid-cols-6">
        {logos.map((logo) => (
          <div
            key={logo}
            className="rounded-2xl border border-slate-200/50 bg-white py-4 text-sm font-semibold uppercase tracking-wide text-slate-400 shadow-sm dark:border-white/5 dark:bg-white/5"
          >
            {logo}
          </div>
        ))}
      </div>
    </Container>
  </Section>
)

const Features = () => (
  <Section id="features">
    <Container>
      <motion.div {...fadeUp} className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Features</p>
        <h2 className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
          Built for mission-critical operations.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 dark:text-slate-300">
          Every workflow, signal, and decision in one platform — secure, audited, and optimized for
          enterprise velocity.
        </p>
      </motion.div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {features.map(({ icon: Icon, title, description }) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true, amount: 0.3 }}
            className="group rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl dark:border-white/10 dark:bg-slate-900/80"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-brand group-hover:bg-brand group-hover:text-white dark:bg-white/5">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{description}</p>
          </motion.div>
        ))}
      </div>
    </Container>
  </Section>
)

const SolutionHighlights = () => (
  <Section id="solutions" className="bg-white dark:bg-slate-900/40">
    <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
      <motion.div {...fadeUp}>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Solutions</p>
        <h2 className="mt-4 text-4xl font-semibold text-slate-900 dark:text-white">
          Workflows. Analytics. Automation. Together.
        </h2>
        <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
          Configure secure workflows, monitor real-time analytics, and launch automation in minutes.
          Nimbus adapts to your operating model with flexible governance and modular capabilities.
        </p>
        <ul className="mt-8 space-y-5 text-sm text-slate-600 dark:text-slate-300">
          <li>• Workflow orchestration with version control and approvals.</li>
          <li>• Advanced analytics layered with predictive signal scoring.</li>
          <li>• Automation and collaboration bridged with contextual insights.</li>
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.4 }}
        className="relative rounded-2xl border border-slate-100 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 text-white shadow-2xl dark:border-white/10"
      >
        <div className="absolute inset-x-8 top-8 h-12 rounded-full bg-white/10 blur-xl" />
        <div className="relative space-y-6">
          <p className="text-sm uppercase tracking-[0.4em] text-white/60">Solution diagram</p>
          <div className="grid grid-cols-2 gap-4">
            {['Workflow', 'Analytics', 'Automation', 'Collaboration'].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/10 p-4 text-center text-sm font-semibold uppercase tracking-wide"
              >
                {item}
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">Live data stream</p>
            <p className="mt-2 text-2xl font-semibold">742 signals · 3 playbooks</p>
            <p className="mt-4 text-sm text-white/70">
              Connect to Snowflake, BigQuery, Workday, SAP, Salesforce, and more with secure OAuth
              or private link integrations.
            </p>
          </div>
        </div>
      </motion.div>
    </Container>
  </Section>
)

const Testimonials = () => (
  <Section id="resources">
    <Container>
      <motion.div {...fadeUp} className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Testimonials</p>
        <h2 className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">
          Teams deliver more with Nimbus.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 dark:text-slate-300">
          High-performing teams rely on Nimbus to orchestrate cross-functional work, automate
          playbooks, and create visibility.
        </p>
      </motion.div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {testimonials.map((testimonial) => (
          <motion.div
            key={testimonial.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-xl dark:border-white/10 dark:bg-slate-900/70"
          >
            <p className="text-lg text-slate-700 dark:text-slate-200">“{testimonial.quote}”</p>
            <div className="mt-8 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-slate-200/80 dark:bg-white/5" />
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">{testimonial.name}</p>
                <p className="text-sm text-slate-500 dark:text-slate-300">
                  {testimonial.role} · {testimonial.company}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Container>
  </Section>
)

const Pricing = () => (
  <Section id="pricing">
    <Container>
      <motion.div {...fadeUp} className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Pricing</p>
        <h2 className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">
          Flexible plans for every stage.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 dark:text-slate-300">
          Start free, then expand with predictable seat-based pricing. Enterprise plans include
          advanced governance, security add-ons, and white-glove support.
        </p>
      </motion.div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {pricingPlans.map((plan) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true, amount: 0.3 }}
            className={`rounded-2xl border p-6 transition hover:-translate-y-1 hover:shadow-2xl dark:bg-slate-900 ${
              plan.highlighted
                ? 'border-brand bg-white shadow-card dark:border-brand/60'
                : 'border-slate-200 bg-white dark:border-white/10'
            }`}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
              {plan.name}
            </p>
            <div className="mt-6 flex items-baseline gap-2 text-slate-900 dark:text-white">
              <p className="text-4xl font-semibold">{plan.price}</p>
              <span className="text-sm text-slate-500">{plan.period}</span>
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{plan.description}</p>
            <ul className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              {plan.features.map((feature) => (
                <li key={feature}>• {feature}</li>
              ))}
            </ul>
            <a
              href="#contact"
              className={`mt-8 block rounded-full border px-6 py-3 text-center text-sm font-semibold transition ${
                plan.highlighted
                  ? 'border-brand bg-brand text-white shadow-card hover:bg-brand-dark'
                  : 'border-slate-300 text-slate-700 hover:border-brand hover:text-brand dark:border-white/20 dark:text-white'
              }`}
            >
              {plan.cta}
            </a>
          </motion.div>
        ))}
      </div>
    </Container>
  </Section>
)

const CTASection = () => (
  <Section id="contact" className="pt-12">
    <Container>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, amount: 0.4 }}
        className="rounded-2xl bg-gradient-to-br from-brand to-sky-500 p-12 text-center text-white shadow-2xl"
      >
        <p className="text-sm uppercase tracking-[0.4em] text-white/70">Ready to get started?</p>
        <h2 className="mt-4 text-3xl font-semibold">Deploy Nimbus in days, not months.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-white/80">
          Join the teams orchestrating their business-critical workflows with Nimbus. Secure, fast,
          and built for scale.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="#pricing"
            className="rounded-full bg-white px-8 py-3 text-sm font-semibold uppercase tracking-wide text-brand shadow-lg"
          >
            Start Free Trial
          </a>
          <a
            href="mailto:sales@nimbus.com"
            className="rounded-full border border-white/60 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:bg-white/10"
          >
            Contact Sales
          </a>
        </div>
      </motion.div>
    </Container>
  </Section>
)

const Footer = () => (
  <footer className="border-t border-slate-200 bg-white py-12 dark:border-white/10 dark:bg-slate-950">
    <Container className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-brand to-sky-400 text-white">
            N
          </div>
          <div>
            <p className="text-lg font-semibold text-slate-900 dark:text-white">NimbusOS</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Modern B2B SaaS platform</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
          Copyright © {new Date().getFullYear()} Nimbus Technologies, Inc. All rights reserved.
        </p>
        <div className="mt-4 flex gap-3 text-slate-500 dark:text-slate-300">
          {[Linkedin, Twitter, Youtube].map((Icon) => (
            <a
              key={Icon.name}
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 hover:border-brand hover:text-brand dark:border-white/10 dark:hover:border-brand dark:hover:text-brand"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

      {footerGroups.map((group) => (
        <div key={group.title}>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
            {group.title}
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {group.links.map((link) => (
              <li key={link}>
                <a className="transition hover:text-brand" href="#">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Container>
  </footer>
)

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode)
  }, [isDarkMode])

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-[-25%] h-[500px] bg-[radial-gradient(circle_at_center,_rgba(37,_99,_235,_0.18),_transparent_55%)] opacity-60 blur-3xl dark:opacity-40" />
        <div className="absolute right-[-10%] top-1/3 h-72 w-72 rounded-full bg-gradient-to-br from-brand/20 via-sky-200/50 to-transparent blur-[120px] dark:from-brand/40 dark:via-slate-800" />
      </div>
      <div className="relative">
        <Navbar isDarkMode={isDarkMode} toggleDarkMode={() => setIsDarkMode((prev) => !prev)} />
        <main>
          <Hero />
          <TrustedBy />
          <Features />
          <SolutionHighlights />
          <Testimonials />
          <Pricing />
          <CTASection />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App
