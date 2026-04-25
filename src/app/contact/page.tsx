"use client";

import { useState, FormEvent } from "react";
import {
  FormInput,
  FormTextarea,
  FormSubmitButton,
  SuccessMessage,
  ErrorMessage,
} from "@/components/FormComponents";
import { FadeIn } from "@/components/animations";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");

    try {
      const payload = {
        timestamp: new Date().toISOString(),
        name: formData.name,
        email: formData.email,
        message: formData.message,
        type: "contact",
      };

      const url = process.env.NEXT_PUBLIC_CONTACT_FORM_URL;
      if (!url) throw new Error("Form endpoint not configured");

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        mode: "no-cors",
      });

      if (res.type === "opaque" || res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error("Submission failed");
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold tracking-widest text-secondary uppercase mb-4">
              Get in Touch
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Contact <span className="gradient-text">Us</span>
            </h1>
            <p className="text-muted text-lg">
              Have questions about ARVista? We&apos;d love to hear from you.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="rounded-2xl bg-card border border-border p-8 lg:p-12">
            {status === "success" ? (
              <SuccessMessage message="Your message has been sent! We'll respond within 24 hours." />
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <FormInput
                    id="contact-name"
                    label="Full Name"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  />
                  <FormInput
                    id="contact-email"
                    label="Email Address"
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  />
                </div>

                <FormTextarea
                  id="contact-message"
                  label="Message"
                  required
                  rows={6}
                  placeholder="Tell us how we can help..."
                  value={formData.message}
                  onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                />

                {status === "error" && <ErrorMessage message={errorMsg} />}

                <FormSubmitButton loading={loading} label="Send Message" loadingLabel="Sending..." />
              </form>
            )}
          </div>
        </FadeIn>

        {/* Contact info cards */}
        <FadeIn delay={0.2}>
          <div className="grid sm:grid-cols-3 gap-4 mt-8">
            <div className="rounded-xl bg-card border border-border p-6 text-center hover:border-secondary/20 transition-colors">
              <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              <p className="text-sm font-semibold text-white">Email</p>
              <p className="text-xs text-muted mt-1">hello@arvista.tech</p>
            </div>
            <div className="rounded-xl bg-card border border-border p-6 text-center hover:border-secondary/20 transition-colors">
              <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <p className="text-sm font-semibold text-white">Office</p>
              <p className="text-xs text-muted mt-1">Dubai, UAE</p>
            </div>
            <div className="rounded-xl bg-card border border-border p-6 text-center hover:border-secondary/20 transition-colors">
              <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </div>
              <p className="text-sm font-semibold text-white">Phone</p>
              <p className="text-xs text-muted mt-1">+971 4 XXX XXXX</p>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
