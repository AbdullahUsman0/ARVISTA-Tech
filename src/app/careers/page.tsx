"use client";

import { useState, useRef, FormEvent } from "react";
import JobCard, { Job } from "@/components/JobCard";
import {
  FormInput,
  FormSelect,
  FormTextarea,
  FormSubmitButton,
  SuccessMessage,
  ErrorMessage,
} from "@/components/FormComponents";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/animations";

const jobs: Job[] = [
  {
    id: "webar-frontend",
    title: "WebAR / Frontend Engineer",
    department: "Engineering",
    type: "Full-time",
    salary: "$90K – $130K",
    location: "Dubai, UAE (Hybrid)",
  },
  {
    id: "3d-content",
    title: "3D Content Specialist",
    department: "Creative",
    type: "Full-time",
    salary: "$70K – $100K",
    location: "Dubai, UAE (On-site)",
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps Engineer",
    department: "Engineering",
    type: "Contract",
    salary: "$100K – $140K",
    location: "Remote",
  },
  {
    id: "sales-csm",
    title: "Sales & Customer Success Manager",
    department: "Sales",
    type: "Full-time",
    salary: "$60K – $90K + Commission",
    location: "Dubai, UAE (On-site)",
  },
];

const positionOptions = jobs.map((j) => ({ value: j.title, label: j.title }));

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    position: "",
    name: "",
    email: "",
    mobile: "",
    linkedin: "",
    why: "",
  });
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleApply = (job: Job) => {
    setSelectedJob(job);
    setFormData((prev) => ({ ...prev, position: job.title }));
    setStatus("idle");
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");
    setErrorMsg("");

    try {
      const payload = {
        timestamp: new Date().toISOString(),
        position: formData.position,
        name: formData.name,
        email: formData.email,
        mobile: formData.mobile,
        linkedin: formData.linkedin,
        why: formData.why,
      };

      const url = process.env.NEXT_PUBLIC_CAREERS_FORM_URL;
      if (!url) throw new Error("Form endpoint not configured");

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        mode: "no-cors",
      });

      // no-cors returns opaque response; assume success
      if (res.type === "opaque" || res.ok) {
        setStatus("success");
        setFormData({ position: "", name: "", email: "", mobile: "", linkedin: "", why: "" });
        setCvFile(null);
        setSelectedJob(null);
      } else {
        throw new Error("Submission failed");
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const wordCount = formData.why.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn>
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-semibold tracking-widest text-secondary uppercase mb-4">
              Join Our Team
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Build the Future of <span className="gradient-text">AR Dining</span>
            </h1>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              We&apos;re looking for passionate people to help us transform the restaurant
              industry. Join a fast-growing startup backed by world-class investors.
            </p>
          </div>
        </FadeIn>

        {/* Job listings */}
        <StaggerChildren className="space-y-4 mb-16">
          {jobs.map((job) => (
            <StaggerItem key={job.id}>
              <JobCard job={job} onApply={handleApply} />
            </StaggerItem>
          ))}
        </StaggerChildren>

        {/* Application form */}
        <div ref={formRef} className="scroll-mt-24">
          <FadeIn>
            <div className="rounded-2xl bg-card border border-border p-8 lg:p-12">
              <h2 className="text-2xl font-bold text-white mb-2">
                {selectedJob ? `Apply for ${selectedJob.title}` : "Submit Your Application"}
              </h2>
              <p className="text-muted mb-8">
                Fill out the form below and we&apos;ll get back to you within 3 business days.
              </p>

              {status === "success" ? (
                <SuccessMessage message="Your application has been submitted successfully! We'll be in touch soon." />
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <FormSelect
                    id="position"
                    label="Position"
                    required
                    options={positionOptions}
                    value={formData.position}
                    onChange={(e) => setFormData((prev) => ({ ...prev, position: e.target.value }))}
                  />

                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormInput
                      id="name"
                      label="Full Name"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    />
                    <FormInput
                      id="email"
                      label="Email Address"
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormInput
                      id="mobile"
                      label="Mobile Number"
                      type="tel"
                      required
                      placeholder="+971 50 123 4567"
                      value={formData.mobile}
                      onChange={(e) => setFormData((prev) => ({ ...prev, mobile: e.target.value }))}
                    />
                    <FormInput
                      id="linkedin"
                      label="LinkedIn Profile"
                      placeholder="https://linkedin.com/in/..."
                      value={formData.linkedin}
                      onChange={(e) => setFormData((prev) => ({ ...prev, linkedin: e.target.value }))}
                    />
                  </div>

                  <FormTextarea
                    id="why"
                    label="Why are you applying?"
                    required
                    rows={5}
                    placeholder="Tell us about yourself and why you'd be a great fit..."
                    maxLength={2000}
                    value={formData.why}
                    onChange={(e) => setFormData((prev) => ({ ...prev, why: e.target.value }))}
                    helperText={`${wordCount}/300 words`}
                  />

                  {/* CV Upload */}
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Upload CV (PDF)
                    </label>
                    <div className="relative rounded-xl border-2 border-dashed border-border bg-white/[0.02] p-6 text-center hover:border-secondary/30 transition-colors">
                      <input
                        type="file"
                        accept=".pdf"
                        id="cv-upload"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                      />
                      <div className="pointer-events-none">
                        <svg className="w-8 h-8 mx-auto text-muted mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                        </svg>
                        {cvFile ? (
                          <p className="text-sm text-secondary font-medium">{cvFile.name}</p>
                        ) : (
                          <p className="text-sm text-muted">
                            Click or drag to upload your CV (PDF, max 5MB)
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {status === "error" && <ErrorMessage message={errorMsg} />}

                  <FormSubmitButton loading={loading} label="Submit Application" loadingLabel="Submitting..." />
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
