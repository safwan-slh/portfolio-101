"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { AboutContactContent } from "@/data";
import { CornerBrackets, CrosshairMarker, SectionHeader } from "@/components/ui";

interface AboutContactSectionProps {
  content: AboutContactContent;
}

export function AboutContactSection({ content }: AboutContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleCopyEmail() {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(content.email).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  }

  return (
    <section
      id="about"
      data-section-number="05"
      className="relative z-10 px-gutter-lg md:px-gutter-xl py-section overflow-hidden"
    >
      <CrosshairMarker className="hidden lg:block absolute -left-2 -bottom-2 z-20" />

      {/* Subtle Dashed Geometric Circle Guide */}
      <div
        className="hidden md:block absolute -right-24 -bottom-24 w-80 h-80 rounded-full border border-dashed border-outline-variant/75 pointer-events-none"
        aria-hidden="true"
      />

      <SectionHeader
        eyebrow={content.header.eyebrow}
        title={content.header.title}
        withBottomDivider
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start relative z-10">
        {/* Left: Bio + Editorial Portrait + Direct Channels */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-start">
            <div className="sm:col-span-5 border border-outline-variant bg-surface-container-low p-gutter-xs rounded-sm">
              <Image
                src={content.portrait.src}
                alt={content.portrait.alt}
                width={420}
                height={448}
                className="w-full h-56 object-cover rounded-none"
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
              className="w-full flex items-center justify-between px-gutter-md py-gutter-sm border border-outline-variant bg-surface-container-low text-on-surface transition-colors duration-state-change ease-state-change hover:bg-inverse-surface hover:text-inverse-on-surface text-left cursor-pointer swiss-focus-ring"
            >
              <span className="font-mono text-label-md">{content.email}</span>
              <span className="font-mono text-label-sm uppercase">
                {copied ? content.copiedEmailLabel : content.copyEmailLabel}
              </span>
            </button>

            {content.externalChannels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between px-gutter-md py-gutter-sm border border-outline-variant bg-surface text-on-surface transition-colors duration-state-change ease-state-change hover:bg-inverse-surface hover:text-inverse-on-surface swiss-focus-ring"
              >
                <span className="font-mono text-label-md">{channel.label}</span>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Right: Direct Message Form */}
        <div className="lg:col-span-6 bg-surface-container-low border border-outline-variant rounded-sm p-gutter-lg">
          <div className="border-b border-outline-variant pb-gutter-md mb-gutter-lg flex items-center justify-between gap-gutter-sm">
            <h3 className="font-title text-title-lg text-on-surface">
              {content.form.title}
            </h3>
            <span className="font-mono text-label-sm text-on-surface-variant uppercase shrink-0">
              {content.form.responseSla}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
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
                placeholder={content.form.namePlaceholder}
                className="w-full bg-surface border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-0 transition-colors duration-state-change ease-state-change"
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
                placeholder={content.form.emailPlaceholder}
                className="w-full bg-surface border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-0 transition-colors duration-state-change ease-state-change"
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
                placeholder={content.form.messagePlaceholder}
                className="w-full bg-surface border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-0 transition-colors duration-state-change ease-state-change"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between pt-gutter-sm gap-gutter-md">
              <button
                type="submit"
                className="group relative inline-flex items-center justify-center gap-gutter-sm bg-surface-container-low text-on-surface px-gutter-lg py-gutter-md transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary cursor-pointer swiss-focus-ring"
              >
                <CornerBrackets size="md" tone="primary" />
                <span className="font-mono text-label-lg uppercase">
                  {content.form.submitLabel}
                </span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>

              {submitted && (
                <span
                  role="status"
                  className="font-mono text-label-sm text-on-surface uppercase"
                >
                  {content.form.feedbackMessage}
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
