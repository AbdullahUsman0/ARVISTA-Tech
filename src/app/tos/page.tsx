import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — ARVista Technologies",
  description: "Terms of Service for ARVista Technologies LLC. Read our terms governing the use of our AR menu platform.",
};

export default function TOSPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest text-secondary uppercase mb-4">
            Legal
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Terms of <span className="gradient-text">Service</span>
          </h1>
          <p className="text-muted">Last updated: April 25, 2026</p>
        </div>

        <div className="prose-dark space-y-8">
          <Section title="1. Agreement to Terms">
            <p>
              By accessing or using the ARVista Technologies LLC (&ldquo;ARVista,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;)
              website, platform, and services (collectively, the &ldquo;Services&rdquo;), you agree to be bound by
              these Terms of Service (&ldquo;Terms&rdquo;). If you do not agree to these Terms, you may not access
              or use the Services.
            </p>
          </Section>

          <Section title="2. Description of Services">
            <p>
              ARVista provides an augmented reality (AR) menu visualization platform for restaurants and
              food service establishments. Our Services include but are not limited to:
            </p>
            <ul>
              <li>WebAR-based 3D menu item visualization</li>
              <li>QR code generation and management</li>
              <li>3D model creation and hosting</li>
              <li>Analytics and reporting dashboards</li>
              <li>Customer support and onboarding</li>
            </ul>
          </Section>

          <Section title="3. Account Registration">
            <p>
              To access certain features of our Services, you may be required to create an account.
              You agree to provide accurate, current, and complete information during registration and
              to update such information to keep it accurate, current, and complete.
            </p>
            <p>
              You are responsible for safeguarding your account credentials and for any activity that
              occurs under your account.
            </p>
          </Section>

          <Section title="4. Subscription & Payment">
            <p>
              Certain aspects of the Services are provided on a subscription basis. You agree to pay
              all fees associated with your chosen plan. All payments are non-refundable unless
              otherwise stated. We reserve the right to modify pricing with 30 days&apos; written notice.
            </p>
          </Section>

          <Section title="5. Intellectual Property">
            <p>
              All content, features, and functionality of the Services — including but not limited to
              text, graphics, logos, icons, 3D models, software, and source code — are owned by
              ARVista Technologies LLC and protected by international copyright, trademark, and other
              intellectual property laws.
            </p>
          </Section>

          <Section title="6. User Content">
            <p>
              You retain ownership of content you submit to the Services (e.g., menu items, photos).
              By submitting content, you grant ARVista a worldwide, non-exclusive, royalty-free license
              to use, reproduce, and display such content solely for the purpose of providing the Services.
            </p>
          </Section>

          <Section title="7. Prohibited Uses">
            <p>You agree not to:</p>
            <ul>
              <li>Use the Services for any unlawful purpose</li>
              <li>Attempt to gain unauthorized access to any part of the Services</li>
              <li>Interfere with or disrupt the integrity of the Services</li>
              <li>Reverse engineer, decompile, or disassemble any part of the Services</li>
              <li>Use automated means to access the Services without our permission</li>
            </ul>
          </Section>

          <Section title="8. Limitation of Liability">
            <p>
              To the maximum extent permitted by applicable law, ARVista Technologies LLC shall not be
              liable for any indirect, incidental, special, consequential, or punitive damages, or any
              loss of profits or revenues, whether incurred directly or indirectly.
            </p>
          </Section>

          <Section title="9. Termination">
            <p>
              We may terminate or suspend your account and access to the Services immediately, without
              prior notice, for conduct that we determine violates these Terms or is harmful to other
              users, us, or third parties, or for any other reason at our sole discretion.
            </p>
          </Section>

          <Section title="10. Governing Law">
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the United
              Arab Emirates, without regard to its conflict of law provisions. Any disputes arising
              under these Terms shall be subject to the exclusive jurisdiction of the courts of Dubai, UAE.
            </p>
          </Section>

          <Section title="11. Contact">
            <p>
              For questions about these Terms, please contact us at:
            </p>
            <p>
              <strong>ARVista Technologies LLC</strong><br />
              Email: legal@arvista.tech<br />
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
