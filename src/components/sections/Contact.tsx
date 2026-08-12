"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { CheckCircle2, LoaderCircle, Send, XCircle } from "lucide-react";
import { motion } from "framer-motion";
import { submitContactForm, type ContactPayload } from "@/api/contact";

const initialValues: ContactPayload = {
  fullName: "",
  email: "",
  subject: "",
  description: "",
};

type ContactStatus = "idle" | "submitting" | "success" | "error";
type ContactFieldName = keyof ContactPayload;

type ContactFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: ContactFieldName;
};

type ContactTextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  name: ContactFieldName;
};

const successMessage = "Thanks for reaching out. Our team will get back to you shortly.";
const fallbackErrorMessage = "We could not send your message right now. Please try again shortly.";
const inputClassName =
  "h-12 w-full rounded-xl border border-hairline bg-paper-soft px-4 text-sm text-ink outline-none placeholder:text-ink-muted focus:border-brand";
const textareaClassName =
  "min-h-28 w-full resize-none rounded-xl border border-hairline bg-paper-soft px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-muted focus:border-brand";

function useContactForm() {
  const [values, setValues] = useState(initialValues);
  const [status, setStatus] = useState<ContactStatus>("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (status !== "success") {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setStatus("idle");
      setMessage("");
    }, 10000);

    return () => window.clearTimeout(timer);
  }, [status]);

  function updateField(field: ContactFieldName, value: string) {
    setValues((currentValues) => ({ ...currentValues, [field]: value }));

    if (status !== "idle") {
      setStatus("idle");
      setMessage("");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    try {
      await submitContactForm(values);
      setValues(initialValues);
      setStatus("success");
      setMessage(successMessage);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : fallbackErrorMessage);
    }
  }

  return {
    handleSubmit,
    message,
    status,
    updateField,
    values,
  };
}

function ContactIntro() {
  return (
    <div>
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-black">Contact us</p>
      <h2 className="max-w-lg text-4xl font-medium tracking-tight text-ink sm:text-5xl lg:text-6xl">
        Got a question?
        <br />
        Let&apos;s connect.
      </h2>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
        Tell us what you need and our legal team will help you find the right next step.
      </p>
      <p className="mt-10 text-xl font-semibold text-ink sm:text-2xl">We&apos;re here to help.</p>
    </div>
  );
}

function ContactField({ label, ...inputProps }: ContactFieldProps) {
  return (
    <label className="grid gap-1.5 text-xs font-medium text-ink">
      {label}
      <input {...inputProps} className={inputClassName} />
    </label>
  );
}

function ContactTextarea({ label, ...textareaProps }: ContactTextareaProps) {
  return (
    <label className="grid gap-1.5 text-xs font-medium text-ink">
      {label}
      <textarea {...textareaProps} className={textareaClassName} />
    </label>
  );
}

function SubmitButton({ status }: { status: ContactStatus }) {
  const isSubmitting = status === "submitting";

  return (
    <motion.button
      type="submit"
      disabled={isSubmitting}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-black bg-black px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isSubmitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
      {isSubmitting ? "Sending..." : "Contact Us"}
    </motion.button>
  );
}

function StatusMessage({ message, status }: { message: string; status: ContactStatus }) {
  if (!message) {
    return null;
  }

  const isSuccess = status === "success";

  return (
    <p
      role="status"
      aria-live="polite"
      className={`mt-4 flex items-start gap-2 rounded-xl border px-4 py-3 text-sm font-semibold leading-relaxed ${
        isSuccess ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-red-200 bg-red-50 text-red-800"
      }`}
    >
      {isSuccess ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" /> : <XCircle className="mt-0.5 h-5 w-5 shrink-0" />}
      <span>{message}</span>
    </p>
  );
}

function ContactForm() {
  const { handleSubmit, message, status, updateField, values } = useContactForm();

  function handleFieldChange(field: ContactFieldName) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      updateField(field, event.target.value);
    };
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 rounded-[20px] border border-hairline bg-white p-6 shadow-[0_20px_60px_rgba(35,35,35,0.08)] sm:p-8">
      <ContactField label="Full name" name="fullName" value={values.fullName} onChange={handleFieldChange("fullName")} autoComplete="name" required placeholder="Your full name" />
      <ContactField label="Email address" name="email" type="email" value={values.email} onChange={handleFieldChange("email")} autoComplete="email" required placeholder="you@example.com" />
      <ContactField label="Subject" name="subject" value={values.subject} onChange={handleFieldChange("subject")} required placeholder="How can we help?" />
      <ContactTextarea label="Description" name="description" value={values.description} onChange={handleFieldChange("description")} required placeholder="Tell us more about your legal requirement." />
      <div>
        <SubmitButton status={status} />
        <StatusMessage message={message} status={status} />
      </div>
    </form>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-paper-soft py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(0,102,255,0.06),transparent_55%)]" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-5 md:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-16 xl:gap-20">
        <ContactIntro />
        <ContactForm />
      </div>
    </section>
  );
}
