"use client";
import type { ComponentProps } from "react";
import { useFormStatus } from "react-dom";
import { buttonClass } from "@/components/ui";

type Props = Omit<ComponentProps<"button">, "type"> & {
  confirmMessage?: string;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  pendingLabel?: string;
};

/** Submit button that asks for confirmation (for destructive actions) and disables while pending. */
export function ConfirmSubmit({ confirmMessage, variant = "primary", size = "md", className, pendingLabel, children, onClick, ...rest }: Props) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      {...rest}
      disabled={pending || rest.disabled}
      className={buttonClass(variant, size, className)}
      onClick={(e) => {
        if (confirmMessage && !window.confirm(confirmMessage)) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
      }}
    >
      {pending && pendingLabel ? pendingLabel : children}
    </button>
  );
}
