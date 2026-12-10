"use client";

import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState, useTransition, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { budgetOptions, serviceOptions, timelineOptions } from "@/content/contact";
import { siteConfig } from "@/config/site";
import { useSound } from "@/hooks/use-sound";
import type { ContactFieldErrors } from "@/lib/schemas/contact";
import { analytics } from "@/services/analytics.service";
import { submitContact } from "@/services/contact.service";
import { cn } from "@/utils/cn";
import { EASE_OUT_EXPO } from "@/utils/motion";

type FormState =
  | { status: "idle" }
  | { status: "invalid"; errors: ContactFieldErrors }
  | { status: "error"; message: string }
  | { status: "sent" }
  | { status: "mailto"; mailto: string };

function text(data: FormData, key: string): string | undefined {
  const value = data.get(key);
  return typeof value === "string" ? value : undefined;
}

interface ContactFormProps {
  /** slug → name and matching service, used to prefill a demo request from `?product=`. */
  products: Record<string, { name: string; service: string }>;
}

/**
 * Lead form. Validates with the shared zod schema, submits through
 * `contactService`, and gives audible + visual feedback.
 */
export function ContactForm({ products }: ContactFormProps) {
  const params = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<FormState>({ status: "idle" });
  const [pending, startTransition] = useTransition();
  const { play } = useSound();

  const product = products[params.get("product") ?? ""];
  const productName = product?.name;
  const preselected = params.get("service") ?? product?.service;
  const errors = state.status === "invalid" ? state.errors : {};
  const errorFor = (key: keyof ContactFieldErrors) => errors[key]?.[0];

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const input = {
      name: text(data, "name"),
      email: text(data, "email"),
      company: text(data, "company"),
      services: data.getAll("services").filter((v): v is string => typeof v === "string"),
      budget: text(data, "budget") ?? "",
      timeline: text(data, "timeline") ?? "",
      message: text(data, "message"),
      website: text(data, "website"),
    };

    startTransition(async () => {
      const result = await submitContact(input);

      if (result.ok) {
        play("success");
        analytics.track("form_submitted", { channel: result.channel });
        if (result.channel === "mailto") {
          setState({ status: "mailto", mailto: result.mailto });
          window.location.href = result.mailto;
        } else {
          setState({ status: "sent" });
        }
        return;
      }

      play("error");
      if (result.reason === "validation") {
        setState({ status: "invalid", errors: result.fieldErrors });
        requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      } else {
        setState({ status: "error", message: result.message });
      }
    });
  };

  if (state.status === "sent" || state.status === "mailto") {
    return <SuccessPanel mailto={state.status === "mailto" ? state.mailto : undefined} />;
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Your name" error={errorFor("name")}>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Ada Lovelace"
            aria-invalid={Boolean(errorFor("name"))}
            aria-describedby="name-msg"
          />
        </Field>
        <Field id="email" label="Work email" error={errorFor("email")}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="ada@company.com"
            aria-invalid={Boolean(errorFor("email"))}
            aria-describedby="email-msg"
          />
        </Field>
      </div>

      <Field id="company" label="Company" optional>
        <Input id="company" name="company" autoComplete="organization" placeholder="Acme Inc." />
      </Field>

      <fieldset aria-describedby={errorFor("services") ? "services-msg" : undefined}>
        <legend className="mb-3 text-sm font-medium text-ink">Which service?</legend>
        <div className="flex flex-wrap gap-2">
          {serviceOptions.map((option) => (
            <label
              key={option.value}
              data-sound="click"
              className={cn(
                "cursor-pointer border border-line bg-surface px-3 py-2 text-[14px] text-ink-2 transition-colors select-none",
                "hover:border-line-strong has-checked:border-accent has-checked:bg-accent-soft has-checked:text-accent",
                "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent",
              )}
            >
              <input
                type="checkbox"
                name="services"
                value={option.label}
                defaultChecked={option.value === preselected}
                aria-invalid={Boolean(errorFor("services"))}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
        {errorFor("services") && (
          <p id="services-msg" role="alert" className="mt-2 text-[13px] text-danger">
            {errorFor("services")}
          </p>
        )}
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="budget" label="Budget" error={errorFor("budget")}>
          <Select
            id="budget"
            name="budget"
            defaultValue=""
            aria-invalid={Boolean(errorFor("budget"))}
            aria-describedby="budget-msg"
          >
            <option value="" disabled>
              Select a range
            </option>
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </Field>
        <Field id="timeline" label="Timeline" error={errorFor("timeline")}>
          <Select
            id="timeline"
            name="timeline"
            defaultValue=""
            aria-invalid={Boolean(errorFor("timeline"))}
            aria-describedby="timeline-msg"
          >
            <option value="" disabled>
              When do you want it live?
            </option>
            {timelineOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field id="message" label="Tell us about the project" error={errorFor("message")}>
        <Textarea
          id="message"
          name="message"
          placeholder="What are you building and who is it for?"
          defaultValue={productName ? `Hi! I'd like a demo of ${productName}.` : undefined}
          aria-invalid={Boolean(errorFor("message"))}
          aria-describedby="message-msg"
        />
      </Field>

      {/* Honeypot: hidden from people and assistive tech, irresistible to bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "error" && (
        <p role="alert" className="border border-danger/30 bg-danger/5 px-4 py-3 text-[14px] text-danger">
          {state.message}
        </p>
      )}

      <div className="flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[12px] text-muted">We reply within one business day.</p>
        <Button type="submit" size="lg" arrow={!pending} disabled={pending} className="w-full sm:w-auto">
          {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
          {pending ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}

function SuccessPanel({ mailto }: { mailto?: string }) {
  return (
    <div role="status" className="flex flex-col items-start py-6">
      <motion.span
        className="grid size-14 place-items-center bg-accent text-accent-ink"
        initial={{ scale: 0.4, opacity: 0, rotate: -20 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
      >
        <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth={2.2}>
          <motion.path
            d="M5 12.5l4.5 4.5L19 7.5"
            strokeLinecap="square"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.25, duration: 0.5, ease: EASE_OUT_EXPO }}
          />
        </svg>
      </motion.span>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6, ease: EASE_OUT_EXPO }}
      >
        <h2 className="mt-8 text-3xl font-semibold tracking-tight">
          {mailto ? "Almost there." : "Message received."}
        </h2>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">
          {mailto ? (
            <>
              Your email app should open with the message ready to send. Didn&apos;t open?{" "}
              <a href={mailto} className="text-accent underline underline-offset-4">
                Try again
              </a>{" "}
              or write to <span className="text-ink">{siteConfig.email}</span>.
            </>
          ) : (
            "Thanks for reaching out. One of the two engineers will reply within one business day with next steps."
          )}
        </p>
      </motion.div>
    </div>
  );
}
