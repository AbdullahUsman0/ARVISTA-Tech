"use client";

import { useState, FormEvent } from "react";
import {
  FormInput,
  FormSelect,
  FormSubmitButton,
  SuccessMessage,
  ErrorMessage,
} from "@/components/FormComponents";
import { FadeIn } from "@/components/animations";

const menuItemOptions = [
  { value: "1-25", label: "1 – 25 items" },
  { value: "26-50", label: "26 – 50 items" },
  { value: "51-100", label: "51 – 100 items" },
  { value: "100+", label: "100+ items" },
];

export default function DemoPage() {
  const [formData, setFormData] = useState({
    name: "",
    restaurant: "",
    menuItems: "",
    phone: "",
    preferredDate: "",
  });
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
        restaurant: formData.restaurant,
        menuItems: formData.menuItems,
        phone: formData.phone,
        preferredDate: formData.preferredDate,
        type: "demo",
      };

      const url = process.env.NEXT_PUBLIC_DEMO_FORM_URL;
      if (!url) throw new Error("Form endpoint not configured");

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        mode: "no-cors",
      });

      if (res.type === "opaque" || res.ok) {
        setStatus("success");
        setFormData({ name: "", restaurant: "", menuItems: "", phone: "", preferredDate: "" });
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
              Get Started
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Request a <span className="gradient-text">Demo</span>
            </h1>
            <p className="text-muted text-lg max-w-xl mx-auto">
              See ARVista in action. Book a personalized demo and discover how AR menus
              can transform your restaurant.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="rounded-2xl bg-card border border-border p-8 lg:p-12">
            {status === "success" ? (
              <SuccessMessage message="Demo request received! Our team will reach out within 24 hours to confirm your session." />
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <FormInput
                    id="demo-name"
                    label="Your Name"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  />
                  <FormInput
                    id="demo-restaurant"
                    label="Restaurant Name"
                    required
                    placeholder="The Golden Fork"
                    value={formData.restaurant}
                    onChange={(e) => setFormData((prev) => ({ ...prev, restaurant: e.target.value }))}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <FormSelect
                    id="demo-menu-items"
                    label="Number of Menu Items"
                    required
                    options={menuItemOptions}
                    value={formData.menuItems}
                    onChange={(e) => setFormData((prev) => ({ ...prev, menuItems: e.target.value }))}
                  />
                  <FormInput
                    id="demo-phone"
                    label="Phone Number"
                    type="tel"
                    required
                    placeholder="+971 50 123 4567"
                    value={formData.phone}
                    onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                  />
                </div>

                <FormInput
                  id="demo-date"
                  label="Preferred Demo Date"
                  type="date"
                  required
                  value={formData.preferredDate}
                  onChange={(e) => setFormData((prev) => ({ ...prev, preferredDate: e.target.value }))}
                />

                {status === "error" && <ErrorMessage message={errorMsg} />}

                <FormSubmitButton loading={loading} label="Book My Demo" loadingLabel="Booking..." />
              </form>
            )}
          </div>
        </FadeIn>

        {/* Trust indicators */}
        <FadeIn delay={0.2}>
          <div className="mt-8 text-center">
            <p className="text-xs text-muted">
              🔒 Your information is secure and will never be shared with third parties.
            </p>
            <div className="flex items-center justify-center gap-6 mt-4 text-muted">
              <span className="text-xs flex items-center gap-1">
                <svg className="w-4 h-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Free demo
              </span>
              <span className="text-xs flex items-center gap-1">
                <svg className="w-4 h-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                No commitment
              </span>
              <span className="text-xs flex items-center gap-1">
                <svg className="w-4 h-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                30-minute session
              </span>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
