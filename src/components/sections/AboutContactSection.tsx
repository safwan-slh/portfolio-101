"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Loader2,
} from "lucide-react";
import type { AboutContactContent } from "@/data";
import {
  Button,
  CornerBrackets,
  Reveal,
  SectionHeader,
  SectionSeamCrosshairs,
} from "@/components/ui";
import { playSound } from "@/lib/sound";

type FormStatus = "idle" | "sending" | "success" | "error";

interface AboutContactSectionProps {
  content: AboutContactContent;
}

export function AboutContactSection({ content }: AboutContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  function handleCopyEmail() {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(content.email).catch(() => {});
    }
    playSound("confirm");
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2000);
  }

  function handleFieldInput() {
    if (status === "success" || status === "error") {
      setStatus("idle");
      setErrorMessage(null);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const formEl = e.currentTarget;
    const formData = new FormData(formEl);

    setStatus("sending");
    setErrorMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        playSound("click");
        setStatus("error");
        setErrorMessage(data.error || content.form.errorFallback);
        return;
      }

      playSound("confirm");
      setStatus("success");
      formEl.reset();
    } catch {
      playSound("click");
      setStatus("error");
      setErrorMessage(content.form.errorFallback);
    }
  }

  const isSending = status === "sending";

  return (
    <section
      id="about"
      data-section-number="05"
      className="scroll-mt-20 sm:scroll-mt-12 lg:scroll-mt-0 relative z-10 px-gutter-lg md:px-gutter-xl py-12 md:py-section"
    >
      <SectionSeamCrosshairs />

      {/* Subtle Dashed Geometric Circle Guide (Bookends Hero Orbit) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute -right-16 -bottom-16 w-56 h-56 md:-right-24 md:-bottom-24 md:w-80 md:h-80 rounded-full border border-dashed border-outline-variant/75 motion-safe:animate-[spin_120s_linear_infinite]" />
      </div>

      <Reveal>
        <SectionHeader
          eyebrow={content.header.eyebrow}
          title={content.header.title}
          withBottomDivider
          actions={
            <>
              <Button
                href={content.headerActions.cv.href}
                variant="secondary"
                size="base"
              >
                <span>{content.headerActions.cv.label}</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 shrink-0 transition-transform duration-state-change ease-state-change group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Button>

              <Button
                href={content.headerActions.resume.href}
                download={content.headerActions.resume.download}
                variant="primary"
                size="base"
              >
                <span>{content.headerActions.resume.label}</span>
                <Download
                  className="w-3.5 h-3.5 shrink-0 transition-transform duration-state-change ease-state-change group-hover/btn:translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Button>
            </>
          }
        />
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start relative z-10">
        {/* Left: Bio + Editorial Portrait + Direct Channels */}
        <Reveal delayMs={60} className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-start">
            <div className="relative sm:col-span-5 border border-outline-variant bg-surface-container-low p-gutter-xs rounded-sm">
              <CornerBrackets size="sm" tone="outline" align="border" />
              <Image
                src={content.portrait.src}
                alt={content.portrait.alt}
                width={420}
                height={448}
                className="w-full aspect-[4/4.2] sm:aspect-auto sm:h-56 object-cover object-top rounded-none"
              />
            </div>

            <div className="sm:col-span-7 flex flex-col gap-gutter-md">
              <p className="font-body text-body-lg text-on-surface text-pretty">
                {content.bioLead}
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {content.bioSecondary}
              </p>
            </div>
          </div>

          {/* Interactive Outbound Link Matrix */}
          <div className="border-t border-outline-variant pt-gutter-lg flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-sm text-on-surface-variant uppercase mb-gutter-xs">
              {content.directChannelsHeading}
            </span>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="group relative overflow-hidden w-full flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm border border-outline-variant rounded-sm bg-surface-container-low text-on-surface transition-colors duration-state-change ease-state-change hover:text-inverse-on-surface hover:border-inverse-surface text-left cursor-pointer swiss-focus-ring"
            >
              <span
                className="absolute inset-0 bg-inverse-surface origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-nav-track ease-nav-track pointer-events-none"
                aria-hidden="true"
              />
              <span className="relative z-10 font-mono text-label-md truncate">
                {content.email}
              </span>
              <span className="relative z-10 inline-flex items-center gap-gutter-xs font-mono text-label-sm uppercase shrink-0">
                <span>
                  {copied ? content.copiedEmailLabel : content.copyEmailLabel}
                </span>
                {copied ? (
                  <Check
                    className="w-3.5 h-3.5 shrink-0"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                ) : (
                  <Copy
                    className="w-3.5 h-3.5 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                )}
              </span>
            </button>

            {content.externalChannels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound("click")}
                className="group relative overflow-hidden w-full flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm border border-outline-variant rounded-sm bg-surface text-on-surface transition-colors duration-state-change ease-state-change hover:text-inverse-on-surface hover:border-inverse-surface swiss-focus-ring"
              >
                <span
                  className="absolute inset-0 bg-inverse-surface origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-nav-track ease-nav-track pointer-events-none"
                  aria-hidden="true"
                />
                <span className="relative z-10 font-mono text-label-md">
                  {channel.label}
                </span>
                <ArrowUpRight
                  className="relative z-10 w-4 h-4 shrink-0 transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </Reveal>

        {/* Right: Direct Message Form */}
        <Reveal delayMs={130} className="lg:col-span-6">
          <div className="group/form relative bg-surface-container-low border border-outline-variant focus-within:border-primary transition-colors duration-state-change ease-state-change rounded-sm p-gutter-md sm:p-gutter-lg">
          <span
            className="absolute inset-0 opacity-0 group-focus-within/form:opacity-100 transition-opacity duration-state-change ease-state-change pointer-events-none"
            aria-hidden="true"
          >
            <CornerBrackets size="md" tone="primary" align="border" />
          </span>

          <div className="border-b border-outline-variant pb-gutter-md mb-gutter-lg flex flex-wrap items-center justify-between gap-gutter-sm">
            <h3 className="font-title text-title-lg text-on-surface">
              {content.form.title}
            </h3>
            <span className="font-mono text-label-sm text-on-surface-variant uppercase shrink-0">
              {content.form.responseSla}
            </span>
          </div>

          <form
            onSubmit={handleSubmit}
            onInput={handleFieldInput}
            className="flex flex-col gap-gutter-md"
          >
            {/* Anti-spam honeypot field */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="sender-website">Website</label>
              <input
                id="sender-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="sender-name"
                className="font-mono text-label-md text-on-surface uppercase"
              >
                {content.form.nameLabel}
              </label>
              <input
                id="sender-name"
                name="name"
                type="text"
                required
                disabled={isSending}
                placeholder={content.form.namePlaceholder}
                className="w-full bg-surface border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-body text-body-lg sm:text-body-md text-on-surface placeholder:text-on-surface-variant/55 focus:border-primary focus:outline-none focus:ring-0 disabled:opacity-60 transition-colors duration-state-change ease-state-change"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="sender-email"
                className="font-mono text-label-md text-on-surface uppercase"
              >
                {content.form.emailLabel}
              </label>
              <input
                id="sender-email"
                name="email"
                type="email"
                required
                disabled={isSending}
                placeholder={content.form.emailPlaceholder}
                className="w-full bg-surface border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-body text-body-lg sm:text-body-md text-on-surface placeholder:text-on-surface-variant/55 focus:border-primary focus:outline-none focus:ring-0 disabled:opacity-60 transition-colors duration-state-change ease-state-change"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="sender-message"
                className="font-mono text-label-md text-on-surface uppercase"
              >
                {content.form.messageLabel}
              </label>
              <textarea
                id="sender-message"
                name="message"
                rows={3}
                required
                minLength={10}
                disabled={isSending}
                placeholder={content.form.messagePlaceholder}
                className="w-full bg-surface border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-body text-body-lg sm:text-body-md text-on-surface placeholder:text-on-surface-variant/55 focus:border-primary focus:outline-none focus:ring-0 disabled:opacity-60 transition-colors duration-state-change ease-state-change"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between pt-gutter-sm gap-gutter-md">
              <Button
                type="submit"
                variant="primary"
                size="md"
                sound={false}
                disabled={isSending}
                className="w-full sm:w-auto"
              >
                <span>
                  {isSending
                    ? content.form.sendingLabel
                    : content.form.submitLabel}
                </span>
                {isSending ? (
                  <Loader2
                    className="w-4 h-4 shrink-0 animate-spin"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                ) : (
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0 transition-transform duration-state-change ease-state-change group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                )}
              </Button>

              {status === "success" && (
                <span
                  role="status"
                  className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-surface border border-outline-variant rounded-sm font-mono text-label-sm text-on-surface uppercase"
                >
                  <Check
                    className="w-3.5 h-3.5 shrink-0"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{content.form.feedbackMessage}</span>
                </span>
              )}

              {status === "error" && errorMessage && (
                <span
                  role="alert"
                  className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-error-container/40 border border-error rounded-sm font-mono text-label-sm text-error uppercase"
                >
                  <AlertCircle
                    className="w-3.5 h-3.5 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{errorMessage}</span>
                </span>
              )}
            </div>
          </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
