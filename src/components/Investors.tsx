"use client";

import { FadeIn, StaggerChildren, StaggerItem } from "./animations";

const metrics = [
  {
    value: "$500K",
    label: "Seed Round",
    description: "Pre-seed funding secured",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    value: "150",
    label: "Restaurants Y1",
    description: "Year one target",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.15c0 .415.336.75.75.75z" />
      </svg>
    ),
  },
  {
    value: "25:1",
    label: "LTV:CAC",
    description: "Lifetime value ratio",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
  },
  {
    value: "UAE",
    label: "First Mover",
    description: "Market advantage",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
];

export default function Investors() {
  return (
    <section id="investors" className="relative py-24 lg:py-32 section-gradient">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-semibold tracking-widest text-secondary uppercase mb-4">
              Investor Relations
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              Why Invest in <span className="gradient-text">ARVista</span>
            </h2>
          </div>
        </FadeIn>

        {/* Metrics */}
        <StaggerChildren className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {metrics.map((metric) => (
            <StaggerItem key={metric.label}>
              <div className="rounded-2xl bg-card border border-border p-6 text-center hover:border-secondary/30 transition-all duration-300 hover:-translate-y-1 group">
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary/20 transition-colors">
                  {metric.icon}
                </div>
                <div className="text-3xl font-bold text-white mb-1">{metric.value}</div>
                <div className="text-sm font-semibold text-secondary">{metric.label}</div>
                <div className="text-xs text-muted mt-1">{metric.description}</div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>

        {/* Investor paragraph */}
        <FadeIn>
          <div className="max-w-4xl mx-auto">
            <div className="rounded-2xl bg-card border border-border p-8 lg:p-12">
              <h3 className="text-xl font-bold text-white mb-4">Investment Opportunity</h3>
              <p className="text-muted leading-relaxed mb-4">
                ARVista Technologies is at the forefront of the $15B restaurant-tech market, 
                uniquely positioned as the first WebAR menu platform in the UAE and broader 
                MENA region. With our proprietary AI-to-3D pipeline, we convert flat menu 
                photos into photorealistic 3D models at 10x lower cost than competitors.
              </p>
              <p className="text-muted leading-relaxed mb-6">
                Our B2B SaaS model delivers strong recurring revenue with an industry-leading 
                25:1 LTV:CAC ratio. With the UAE&apos;s thriving restaurant scene (15,000+ 
                establishments) and growing tech adoption, ARVista is poised for rapid 
                expansion across the GCC and beyond.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="mailto:investors@arvista.tech"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg hover:shadow-secondary/30 transition-all hover:scale-105"
                  id="investor-email-cta"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  investors@arvista.tech
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-all"
                  id="investor-pdf-download"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                  Download Investor PDF
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
