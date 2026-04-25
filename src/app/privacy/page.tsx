import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — ARVista Technologies",
  description: "Privacy Policy for ARVista Technologies LLC. Learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest text-secondary uppercase mb-4">
            Legal
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Privacy <span className="gradient-text">Policy</span>
          </h1>
          <p className="text-muted">Last updated: April 25, 2026</p>
        </div>

        <div className="space-y-8">
          <Section title="1. Information We Collect">
            <p>We collect information you provide directly, including:</p>
            <ul>
              <li><strong>Account Information:</strong> Name, email, phone number, restaurant details</li>
              <li><strong>Menu Content:</strong> Photos, descriptions, pricing of menu items</li>
              <li><strong>Payment Information:</strong> Billing address, payment method (processed by our third-party provider)</li>
              <li><strong>Communications:</strong> Emails, support requests, feedback</li>
            </ul>
            <p>We automatically collect:</p>
            <ul>
              <li><strong>Usage Data:</strong> Pages viewed, features used, interaction patterns</li>
              <li><strong>Device Information:</strong> Browser type, operating system, device identifiers</li>
              <li><strong>AR Interaction Data:</strong> QR scan frequency, 3D model view duration, menu item engagement</li>
            </ul>
          </Section>

          <Section title="2. How We Use Your Information">
            <p>We use the information we collect to:</p>
            <ul>
              <li>Provide, maintain, and improve our Services</li>
              <li>Process transactions and send related information</li>
              <li>Generate 3D models of your menu items</li>
              <li>Send technical notices, updates, and support messages</li>
              <li>Respond to your comments, questions, and requests</li>
              <li>Analyze usage patterns to improve user experience</li>
              <li>Detect, investigate, and prevent fraudulent transactions</li>
            </ul>
          </Section>

          <Section title="3. Information Sharing">
            <p>
              We do not sell your personal information. We may share information with:
            </p>
            <ul>
              <li><strong>Service Providers:</strong> Third parties that perform services on our behalf (hosting, analytics, payment processing)</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
              <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
            </ul>
          </Section>

          <Section title="4. Data Security">
            <p>
              We implement industry-standard security measures to protect your personal information,
              including encryption in transit (TLS/SSL) and at rest. However, no method of transmission
              over the Internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </Section>

          <Section title="5. Data Retention">
            <p>
              We retain your personal information for as long as your account is active or as needed
              to provide Services. We will retain and use information as necessary to comply with legal
              obligations, resolve disputes, and enforce agreements.
            </p>
          </Section>

          <Section title="6. Your Rights">
            <p>You have the right to:</p>
            <ul>
              <li>Access and receive a copy of your personal data</li>
              <li>Rectify inaccurate personal data</li>
              <li>Request deletion of your personal data</li>
              <li>Object to processing of your personal data</li>
              <li>Data portability</li>
              <li>Withdraw consent at any time</li>
            </ul>
          </Section>

          <Section title="7. Cookies & Tracking">
            <p>
              We use cookies and similar tracking technologies to collect and track information about
              your use of our Services. You can control cookies through your browser settings. Essential
              cookies required for the Services cannot be disabled.
            </p>
          </Section>

          <Section title="8. International Transfers">
            <p>
              Your information may be transferred to and maintained on servers located outside of your
              jurisdiction. We ensure that such transfers comply with applicable data protection laws
              and that appropriate safeguards are in place.
            </p>
          </Section>

          <Section title="9. Children&apos;s Privacy">
            <p>
              Our Services are not intended for individuals under the age of 18. We do not knowingly
              collect personal information from children. If we learn we have collected information
              from a child, we will take steps to delete it.
            </p>
          </Section>

          <Section title="10. Changes to This Policy">
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes
              by posting the new policy on this page and updating the &ldquo;Last updated&rdquo; date.
            </p>
          </Section>

          <Section title="11. Contact Us">
            <p>
              For questions or concerns about this Privacy Policy, please contact:
            </p>
            <p>
              <strong>ARVista Technologies LLC — Data Protection Team</strong><br />
              Email: privacy@arvista.tech<br />
              Dubai, United Arab Emirates
            </p>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-card border border-border p-6 lg:p-8">
      <h2 className="text-lg font-bold text-white mb-4">{title}</h2>
      <div className="text-muted text-sm leading-relaxed space-y-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_strong]:text-white">
        {children}
      </div>
    </div>
  );
}
