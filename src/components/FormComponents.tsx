"use client";

import { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

/* ──────── Input ──────── */
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function FormInput({ label, error, id, ...props }: InputProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-white mb-2">
        {label}
        {props.required && <span className="text-secondary ml-1">*</span>}
      </label>
      <input
        id={id}
        className={`w-full rounded-xl bg-white/5 border px-4 py-3 text-sm text-white placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all ${
          error ? "border-error" : "border-border hover:border-secondary/30"
        }`}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-error">{error}</p>}
    </div>
  );
}

/* ──────── Select ──────── */
interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  options: { value: string; label: string }[];
}

export function FormSelect({ label, error, id, options, ...props }: SelectProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-white mb-2">
        {label}
        {props.required && <span className="text-secondary ml-1">*</span>}
      </label>
      <select
        id={id}
        className={`w-full rounded-xl bg-white/5 border px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all appearance-none ${
          error ? "border-error" : "border-border hover:border-secondary/30"
        }`}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23999'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 12px center",
          backgroundSize: "16px",
        }}
        {...props}
      >
        <option value="" className="bg-card text-muted">Select...</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-card text-white">
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1.5 text-xs text-error">{error}</p>}
    </div>
  );
}

/* ──────── Textarea ──────── */
interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  helperText?: string;
}

export function FormTextarea({ label, error, id, helperText, ...props }: TextareaProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-white mb-2">
        {label}
        {props.required && <span className="text-secondary ml-1">*</span>}
      </label>
      <textarea
        id={id}
        className={`w-full rounded-xl bg-white/5 border px-4 py-3 text-sm text-white placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all resize-y ${
          error ? "border-error" : "border-border hover:border-secondary/30"
        }`}
        {...props}
      />
      {helperText && !error && <p className="mt-1.5 text-xs text-muted">{helperText}</p>}
      {error && <p className="mt-1.5 text-xs text-error">{error}</p>}
    </div>
  );
}

/* ──────── Submit Button ──────── */
interface SubmitProps {
  loading: boolean;
  label: string;
  loadingLabel?: string;
}

export function FormSubmitButton({ loading, label, loadingLabel = "Submitting..." }: SubmitProps) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-secondary/20 transition-all hover:shadow-secondary/40 hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
      id="form-submit-btn"
    >
      {loading ? (
        <>
          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          {loadingLabel}
        </>
      ) : (
        <>
          {label}
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </>
      )}
    </button>
  );
}

/* ──────── Status Messages ──────── */
export function SuccessMessage({ message }: { message: string }) {
  return (
    <div className="rounded-xl bg-success/10 border border-success/20 p-6 text-center">
      <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-success/20 flex items-center justify-center">
        <svg className="w-6 h-6 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <p className="text-success font-semibold">{message}</p>
    </div>
  );
}

export function ErrorMessage({ message }: { message: string }) {
  return (
    <div className="rounded-xl bg-error/10 border border-error/20 p-4">
      <div className="flex items-center gap-3">
        <svg className="w-5 h-5 text-error shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
        <p className="text-sm text-error">{message}</p>
      </div>
    </div>
  );
}
