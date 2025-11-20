'use client';

import { useState } from 'react';
import Reveal from './Reveal';
import { TiltCard } from './TiltCard';

type PricingProps = {
  reducedMotion: boolean;
};

type Plan = {
  name: string;
  description: string;
  price: {
    monthly: string;
    yearly: string;
  };
  features: string[];
  featured?: boolean;
  badge?: string;
};

const plans: Plan[] = [
  {
    name: 'Developer',
    description: 'Solo builders exploring Probe for personal work.',
    price: { monthly: '$0', yearly: '$0' },
    features: ['Unlimited local profiles', '1 project memory space', 'Community support'],
  },
  {
    name: 'Team',
    description: 'Cross-functional teams shipping faster together.',
    price: { monthly: '$39', yearly: '$29' },
    features: ['5 project memory spaces', 'AI task collaboration', 'Priority support', 'Shared asset library'],
    featured: true,
    badge: 'Most Popular',
  },
  {
    name: 'Enterprise',
    description: 'Scale securely with custom workflows and controls.',
    price: { monthly: 'Custom', yearly: 'Custom' },
    features: ['Unlimited projects', 'Dedicated success engineer', 'SOC2 & SSO', 'Private deployment'],
  },
];

const billingCopy = {
  monthly: 'Monthly billing',
  yearly: 'Yearly billing (save 25%)',
};

export default function Pricing({ reducedMotion }: PricingProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const handleToggle = () => {
    setBillingCycle((prev) => (prev === 'monthly' ? 'yearly' : 'monthly'));
  };

  return (
    <section id="pricing" className="section-padding bg-[#050505] px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <Reveal reducedMotion={reducedMotion} className="text-center">
          <p className="text-xs uppercase tracking-[0.5em] text-slate-500">pricing</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight">Plans built for every Probe team</h2>
          <p className="mt-3 text-slate-400">Switch between monthly or yearly any time. No surprises.</p>
        </Reveal>

        <Reveal reducedMotion={reducedMotion} delay={0.05} className="mt-10 flex flex-col items-center gap-4 text-sm text-slate-300">
          <span>{billingCopy[billingCycle]}</span>
          <button
            type="button"
            onClick={handleToggle}
            role="switch"
            aria-checked={billingCycle === 'yearly'}
            className={`billing-toggle ${billingCycle === 'yearly' ? 'billing-toggle--active' : ''}`}
          >
            <span className="billing-toggle__label">Monthly</span>
            <span className="billing-toggle__track">
              <span className="billing-toggle__thumb" />
            </span>
            <span className="billing-toggle__label">Yearly</span>
          </button>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal reducedMotion={reducedMotion} delay={0.08 + index * 0.06} key={plan.name}>
              <TiltCard
                reducedMotion={reducedMotion}
                intensity={5}
                className={`pricing-card interactive-card flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-6 ${
                  plan.featured ? 'pricing-card--featured' : ''
                }`}
              >
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-400">{plan.badge || 'Plan'}</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">{plan.name}</h3>
                  </div>
                  {plan.featured && (
                    <span className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                      Featured
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-400">{plan.description}</p>

                <div className="mt-6">
                  <span className="text-4xl font-semibold text-white">{plan.price[billingCycle]}</span>
                  {plan.price[billingCycle] !== 'Custom' && <span className="text-sm text-slate-500"> /seat</span>}
                </div>

                <ul className="mt-6 space-y-3 text-sm text-slate-300">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-white/50" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <button
                    type="button"
                    className={`interactive-button pricing-button inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white ${
                      plan.featured ? 'bg-white/15' : 'bg-white/5'
                    }`}
                  >
                    Choose {plan.name}
                  </button>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
