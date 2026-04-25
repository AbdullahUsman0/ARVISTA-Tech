"use client";

import { FadeIn } from "./animations";

export default function ProblemSolution() {
  return (
    <section className="relative py-24 lg:py-32 section-gradient">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-semibold tracking-widest text-secondary uppercase mb-4">
              The Challenge
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              Flat Menus Kill <span className="gradient-text">Appetite</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Problem */}
          <FadeIn delay={0.1}>
            <div className="relative rounded-2xl bg-card border border-border p-8 lg:p-10 hover:border-error/30 transition-colors group">
              <div className="absolute top-0 left-0 w-full h-1 rounded-t-2xl bg-gradient-to-r from-error/50 to-transparent" />
              <div className="w-12 h-12 rounded-xl bg-error/10 flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-error" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">The Problem</h3>
              <p className="text-muted leading-relaxed mb-6">
                Over <span className="text-white font-semibold">60% of diners</span> say they&apos;ve been
                disappointed by a dish that didn&apos;t match its text description. Static, text-only
                menus lead to wrong expectations, increased returns, and lower satisfaction scores.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-error/5 border border-error/10 p-4 text-center">
                  <div className="text-2xl font-bold text-error">60%</div>
                  <div className="text-xs text-muted mt-1">Disappointed diners</div>
                </div>
                <div className="rounded-xl bg-error/5 border border-error/10 p-4 text-center">
                  <div className="text-2xl font-bold text-error">23%</div>
                  <div className="text-xs text-muted mt-1">Higher return rates</div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Solution */}
          <FadeIn delay={0.2}>
            <div className="relative rounded-2xl bg-card border border-border p-8 lg:p-10 hover:border-secondary/30 transition-colors group">
              <div className="absolute top-0 left-0 w-full h-1 rounded-t-2xl bg-gradient-to-r from-secondary/50 to-transparent" />
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">The ARVista Solution</h3>
              <p className="text-muted leading-relaxed mb-6">
                ARVista uses <span className="text-white font-semibold">WebAR technology</span> and
                QR codes to let diners preview every dish as a photorealistic 3D model — right on
                their table. No app downloads, no friction. Just scan and see.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-secondary/5 border border-secondary/10 p-4 text-center">
                  <div className="text-2xl font-bold text-secondary">35%</div>
                  <div className="text-xs text-muted mt-1">Higher satisfaction</div>
                </div>
                <div className="rounded-xl bg-secondary/5 border border-secondary/10 p-4 text-center">
                  <div className="text-2xl font-bold text-secondary">22%</div>
                  <div className="text-xs text-muted mt-1">Revenue increase</div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
