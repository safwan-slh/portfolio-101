"use client";

import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEvent,
  ReactNode,
} from "react";
import Link from "next/link";
import { playSound, type SoundKind } from "@/lib/sound";
import { CornerBrackets } from "./CornerBrackets";

export type ButtonVariant = "primary" | "secondary" | "utility";
export type ButtonSize = "sm" | "compact" | "base" | "md" | "icon";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Overrides hover fill behavior to invert solidly into `primary` / `on-primary`. */
  invertOnHover?: boolean;
  /** Starts label in muted `on-surface-variant` and brightens on hover. */
  muted?: boolean;
  /** Tactile Web Audio feedback on click; set `false` to silence or override manually. */
  sound?: SoundKind | false;
  children: ReactNode;
  className?: string;
}

type ButtonAsButtonProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: undefined;
  };

type ButtonAsAnchorProps = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsAnchorProps;

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-gutter-sm py-gutter-xs text-label-sm",
  compact: "px-gutter-sm py-gutter-xs text-label-md",
  base: "px-gutter-md py-gutter-sm text-label-md",
  md: "px-gutter-lg py-gutter-md text-label-lg",
  icon: "p-1.5",
};

const INNER_GAP_CLASSES: Record<ButtonSize, string> = {
  sm: "gap-gutter-xs",
  compact: "gap-gutter-xs",
  base: "gap-gutter-sm",
  md: "gap-gutter-sm",
  icon: "",
};

const BRACKET_SIZE: Record<ButtonSize, "sm" | "md"> = {
  sm: "sm",
  compact: "sm",
  base: "sm",
  md: "md",
  icon: "sm",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    invertOnHover,
    muted = false,
    sound = "click",
    children,
    className = "",
    ...rest
  } = props;

  const shouldInvert = invertOnHover ?? variant === "primary";
  const bracketTone = variant === "primary" ? "primary" : "outline";

  const surfaceClass =
    variant === "primary"
      ? "bg-linear-to-b from-surface-container-lowest to-surface-container-low dark:from-surface-container dark:to-surface-container-low border-outline-variant hover:border-primary"
      : variant === "secondary"
        ? "bg-surface/90 border-outline-variant hover:border-primary"
        : "bg-surface/90 border-outline-variant/85 hover:border-primary";

  const textClass = shouldInvert
    ? muted
      ? "text-on-surface-variant hover:text-on-primary"
      : "text-on-surface hover:text-on-primary"
    : muted
      ? "text-on-surface-variant hover:text-on-surface"
      : "text-on-surface";

  const sweepFillClass = shouldInvert
    ? "bg-primary"
    : variant === "secondary"
      ? "bg-surface-container-high/85 dark:bg-surface-container-high"
      : "bg-surface-container-low";

  const sharedClasses = [
    "group/btn relative inline-flex items-center justify-center border rounded-sm font-mono uppercase cursor-pointer select-none",
    "transition-[color,border-color,transform] duration-state-change ease-state-change active:scale-[0.985]",
    "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
    "swiss-focus-ring",
    SIZE_CLASSES[size],
    surfaceClass,
    textClass,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const innerContent = (
    <>
      <CornerBrackets
        size={BRACKET_SIZE[size]}
        tone={bracketTone}
        hoverPrimary={bracketTone === "outline"}
        align="border"
      />
      <span
        className="absolute inset-0 overflow-hidden rounded-[1px] pointer-events-none"
        aria-hidden="true"
      >
        <span
          className={`block w-full h-full ${sweepFillClass} origin-left scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-nav-track ease-nav-track`}
        />
      </span>
      <span
        className={`relative z-10 inline-flex items-center justify-center ${INNER_GAP_CLASSES[size]}`}
      >
        {children}
      </span>
    </>
  );

  if ("href" in rest && typeof rest.href === "string") {
    const { href, onClick, ...anchorProps } = rest;
    const handleAnchorClick = (e: MouseEvent<HTMLAnchorElement>) => {
      if (sound !== false) playSound(sound);
      onClick?.(e);
    };

    const isInternalRoute = href.startsWith("/") && !anchorProps.download;
    if (isInternalRoute) {
      return (
        <Link
          href={href}
          onClick={handleAnchorClick}
          className={sharedClasses}
          {...anchorProps}
        >
          {innerContent}
        </Link>
      );
    }
    return (
      <a
        href={href}
        onClick={handleAnchorClick}
        className={sharedClasses}
        {...anchorProps}
      >
        {innerContent}
      </a>
    );
  }

  const {
    type = "button",
    onClick,
    ...buttonProps
  } = rest as ButtonHTMLAttributes<HTMLButtonElement>;

  const handleButtonClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (sound !== false) playSound(sound);
    onClick?.(e);
  };

  return (
    <button
      type={type}
      onClick={handleButtonClick}
      className={sharedClasses}
      {...buttonProps}
    >
      {innerContent}
    </button>
  );
}
