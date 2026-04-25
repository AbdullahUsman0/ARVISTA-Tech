"use client";

import { FadeIn, StaggerChildren, StaggerItem } from "./animations";

const founders = [
  {
    name: "Mahad Al-Rashid",
    role: "CEO & Co-Founder",
    bio: "Serial entrepreneur with 10+ years in hospitality tech. Previously led digital transformation at a leading UAE restaurant group. Passionate about merging technology with dining experiences.",
    initials: "MA",
  },
  {
    name: "Sarah Chen",
    role: "CTO & Co-Founder",
    bio: "Former Google AR engineer with expertise in WebXR and 3D rendering pipelines. Built AR solutions used by 50M+ users worldwide. Stanford CS graduate.",
    initials: "SC",
  },
  {
    name: "Omar Hassan",
    role: "COO & Co-Founder",
    bio: "Operations strategist with deep expertise in scaling SaaS platforms across MENA. Ex-McKinsey consultant specializing in food-tech and hospitality.",
    initials: "OH",
  },
];

const boardMembers = [
  { name: "Dr. Aisha Patel", role: "Independent Director", org: "Ex-VP Innovation, Marriott" },
  { name: "James Morrison", role: "Board Advisor", org: "Partner, TechVentures Capital" },
  { name: "Fatima Al-Sayed", role: "Board Member", org: "Founder, MENA FoodTech Fund" },
  { name: "David Kim", role: "Board Advisor", org: "Ex-CTO, DoorDash" },
  { name: "Priya Sharma", role: "Independent Director", org: "CEO, Hospitality AI Labs" },
];

export default function Board() {
  return (
    <section id="board" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-semibold tracking-widest text-secondary uppercase mb-4">
              Leadership
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              Board & <span className="gradient-text">Leadership</span>
            </h2>
            <p className="mt-4 text-muted text-lg max-w-2xl mx-auto">
              A world-class team building the future of restaurant technology.
            </p>
          </div>
        </FadeIn>

        {/* Founders */}
        <StaggerChildren className="grid md:grid-cols-3 gap-8 mb-16">
          {founders.map((founder) => (
            <StaggerItem key={founder.name}>
              <div className="rounded-2xl bg-card border border-border p-8 hover:border-secondary/30 transition-all duration-300 hover:-translate-y-1 text-center group">
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl font-bold text-white shadow-lg group-hover:scale-110 transition-transform">
                  {founder.initials}
                </div>
                <h3 className="text-lg font-bold text-white">{founder.name}</h3>
                <p className="text-sm text-secondary font-medium mt-1">{founder.role}</p>
                <p className="text-sm text-muted mt-4 leading-relaxed">{founder.bio}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>

        {/* Board members */}
        <FadeIn>
          <h3 className="text-xl font-bold text-white text-center mb-8">Board of Directors & Advisors</h3>
        </FadeIn>
        <StaggerChildren className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-16">
          {boardMembers.map((member) => (
            <StaggerItem key={member.name}>
              <div className="rounded-xl bg-card border border-border p-5 hover:border-secondary/20 transition-all text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-white/5 flex items-center justify-center text-sm font-bold text-muted">
                  {member.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <h4 className="text-sm font-semibold text-white">{member.name}</h4>
                <p className="text-xs text-secondary mt-0.5">{member.role}</p>
                <p className="text-xs text-muted mt-1">{member.org}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>

        {/* CEO Quote */}
        <FadeIn>
          <div className="relative rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/10 border border-border p-8 lg:p-12 max-w-3xl mx-auto text-center">
            <svg className="w-10 h-10 mx-auto text-secondary/30 mb-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
            </svg>
            <blockquote className="text-lg lg:text-xl text-white font-medium leading-relaxed italic">
              &ldquo;We&apos;re not just digitizing menus — we&apos;re reimagining the entire dining experience. 
              ARVista bridges the gap between expectation and reality, one dish at a time.&rdquo;
            </blockquote>
            <div className="mt-6">
              <p className="font-semibold text-white">Mahad Al-Rashid</p>
              <p className="text-sm text-muted">CEO & Co-Founder, ARVista Technologies</p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
