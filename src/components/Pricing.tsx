"use client";

import Link from "next/link";
import { FadeIn, StaggerChildren, StaggerItem } from "./animations";

interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

const tiers: PricingTier[] = [
  {
    name: "Starter",
    price: "$199",
    period: "/month",
    description: "Perfect for single-location restaurants getting started with AR.",
    features: [
      "Up to 25 menu items in 3D",
      "1 QR code set",
      "Basic analytics dashboard",
      "Email support",
      "Standard 3D model quality",
      "Monthly menu updates",
    ],
    highlighted: false,
    cta: "Get Started",
  },
  {
    name: "Growth",
    price: "$499",
    period: "/month",
    description: "For growing restaurants ready to maximize the AR dining experience.",
    features: [
      "Up to 100 menu items in 3D",
      "Unlimited QR codes",
      "Advanced analytics & heatmaps",
      "Priority support",
      "Premium 3D model quality",
      "Weekly menu updates",
      "Custom branding",
      "A/B testing tools",
    ],
    highlighted: true,
    cta: "Start Free Trial",
  },
  {
    name: "Enterprise",
    price: "$999",
    period: "/month",
    description: "For chains and franchises needing enterprise-grade AR solutions.",
    features: [
      "Unlimited menu items",
      "Multi-location support",
      "Dedicated account manager",
      "24/7 phone support",
      "Photorealistic 3D models",
      "Real-time menu updates",
      "API access",
      "White-label solution",
      "Custom integrations",
    ],
    highlighted: false,
    cta: "Contact Sales",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32 section-gradient">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-semibold tracking-widest text-secondary uppercase mb-4">
              Pricing Plans
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              Simple, Transparent <span className="gradient-text">Pricing</span>
            </h2>
            <p className="mt-4 text-muted text-lg max-w-2xl mx-auto">
              Choose the plan that fits your restaurant. All plans include a 14-day free trial.
            </p>
          </div>
        </FadeIn>

        <StaggerChildren className="grid md:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier) => (
            <StaggerItem key={tier.name}>
              <PricingCard tier={tier} />
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

function PricingCard({ tier }: { tier: PricingTier }) {
  return (
    <div
      className={`relative rounded-2xl border p-8 flex flex-col h-full transition-all duration-300 hover:-translate-y-1 ${
        tier.highlighted
          ? "bg-gradient-to-b from-secondary/10 to-card border-secondary/40 shadow-xl shadow-secondary/10"
          : "bg-card border-border hover:border-secondary/20"
      }`}
    >
      {tier.highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-1 text-xs font-bold text-white shadow-lg">
            Most Popular
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white">{tier.name}</h3>
        <p className="text-sm text-muted mt-1">{tier.description}</p>
      </div>

      <div className="mb-6">
        <span className="text-4xl font-bold text-white">{tier.price}</span>
        <span className="text-muted">{tier.period}</span>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm">
            <svg className="w-5 h-5 text-secondary shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-muted">{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        href="/demo"
        className={`block w-full text-center rounded-xl py-3 text-sm font-semibold transition-all ${
          tier.highlighted
            ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-secondary/20 hover:shadow-secondary/40 hover:scale-[1.02]"
            : "bg-white/5 text-white border border-border hover:bg-white/10 hover:border-secondary/30"
        }`}
        id={`pricing-cta-${tier.name.toLowerCase()}`}
      >
        {tier.cta}
      </Link>
    </div>
  );
}
