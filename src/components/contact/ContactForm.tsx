"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  companyWebsite: string; // honeypot
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  companyWebsite: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateClient(data: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (data.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  if (!EMAIL_RE.test(data.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (data.subject.trim().length < 3) {
    errors.subject = "Please add a brief subject (at least 3 characters).";
  }
  if (data.message.trim().length < 10) {
    errors.message = "Please enter a message of at least 10 characters.";
  }
  return errors;
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const clientErrors = validateClient(form);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus("error");
      setFeedback("Please review the highlighted fields before sending.");
      return;
    }

    setErrors({});
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !payload.ok) {
        if (payload.errors) setErrors(payload.errors);
        setStatus("error");
        setFeedback(
          payload.message ||
            "Unable to deliver your message right now. Please try emailing directly."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        payload.message ||
          "Thank you! Your message has been delivered to Sarthak Shaw."
      );
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending your message. Please use direct email or phone."
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="obsidian-card rounded-sm p-6 sm:p-8"
    >
      <div className="border-b border-[#282D2B] pb-4">
        <p className="font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
          Send a Message
        </p>
        <p className="mt-1 text-sm text-[#969B99]">
          Direct inquiry for internships, project collaboration, or technical
          discussions.
        </p>
      </div>

      {/* Honeypot anti-spam trap hidden from screen readers & keyboard users */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="companyWebsite">Leave this field empty</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.companyWebsite}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, companyWebsite: e.target.value }))
          }
        />
      </div>

      <div className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-mono text-xs tracking-wider text-[#F4F5F3] uppercase"
            >
              Name <span className="text-[#C5F467]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
              value={form.name}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, name: e.target.value }))
              }
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className="mt-2 w-full rounded-sm border border-[#282D2B] bg-[#08090A] px-3.5 py-2.5 text-sm text-[#F4F5F3] placeholder:text-[#969B99]/60 focus:border-[#C5F467] focus:outline-none"
            />
            {errors.name ? (
              <p
                id="name-error"
                role="alert"
                className="mt-1.5 font-mono text-xs text-red-400"
              >
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-mono text-xs tracking-wider text-[#F4F5F3] uppercase"
            >
              Email <span className="text-[#C5F467]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="mt-2 w-full rounded-sm border border-[#282D2B] bg-[#08090A] px-3.5 py-2.5 text-sm text-[#F4F5F3] placeholder:text-[#969B99]/60 focus:border-[#C5F467] focus:outline-none"
            />
            {errors.email ? (
              <p
                id="email-error"
                role="alert"
                className="mt-1.5 font-mono text-xs text-red-400"
              >
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block font-mono text-xs tracking-wider text-[#F4F5F3] uppercase"
          >
            Subject <span className="text-[#C5F467]">*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            placeholder="Internship opportunity / Project inquiry"
            value={form.subject}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, subject: e.target.value }))
            }
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "subject-error" : undefined}
            className="mt-2 w-full rounded-sm border border-[#282D2B] bg-[#08090A] px-3.5 py-2.5 text-sm text-[#F4F5F3] placeholder:text-[#969B99]/60 focus:border-[#C5F467] focus:outline-none"
          />
          {errors.subject ? (
            <p
              id="subject-error"
              role="alert"
              className="mt-1.5 font-mono text-xs text-red-400"
            >
              {errors.subject}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block font-mono text-xs tracking-wider text-[#F4F5F3] uppercase"
          >
            Message <span className="text-[#C5F467]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            placeholder="Share details about the opportunity or project..."
            value={form.message}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, message: e.target.value }))
            }
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className="mt-2 w-full rounded-sm border border-[#282D2B] bg-[#08090A] px-3.5 py-2.5 text-sm text-[#F4F5F3] placeholder:text-[#969B99]/60 focus:border-[#C5F467] focus:outline-none"
          />
          {errors.message ? (
            <p
              id="message-error"
              role="alert"
              className="mt-1.5 font-mono text-xs text-red-400"
            >
              {errors.message}
            </p>
          ) : null}
        </div>

        {/* Accessible status feedback */}
        <div aria-live="polite" className="min-h-[1.5rem]">
          {status === "success" ? (
            <div className="flex items-start gap-2.5 rounded-sm border border-[#C5F467]/40 bg-[#C5F467]/10 p-3.5 text-sm text-[#C5F467]">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{feedback}</span>
            </div>
          ) : null}

          {status === "error" && feedback ? (
            <div className="flex items-start gap-2.5 rounded-sm border border-red-500/40 bg-red-500/10 p-3.5 text-sm text-red-300">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{feedback}</span>
            </div>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#C5F467] px-5 py-3 text-sm font-semibold text-[#08090A] transition-colors hover:bg-[#d4fa85] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
