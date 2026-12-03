import type { ComponentProps, ReactNode } from "react";
import { Link, type LinkProps } from "react-router";

type Variant = "primary" | "secondary" | "ghost";

const base =
    "group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-200 active:scale-[0.98]";

const variants: Record<Variant, string> = {
    primary: "btn-primary",
    secondary:
        "border border-line-strong bg-white/[0.03] text-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] hover:border-white/25 hover:bg-white/[0.06]",
    ghost: "text-fg-muted hover:text-fg",
};

const classes = (variant: Variant, className?: string) => `${base} ${variants[variant]} ${className ?? ""}`;

type Shared = { variant?: Variant; children: ReactNode; className?: string };

/** External or anchor link styled as a button. */
export const ButtonAnchor = ({ variant = "primary", className, children, ...props }: Shared & ComponentProps<"a">) => (
    <a className={classes(variant, className)} {...props}>
        {children}
    </a>
);

/** In-app router link styled as a button. */
export const ButtonLink = ({ variant = "primary", className, children, ...props }: Shared & LinkProps) => (
    <Link className={classes(variant, className)} {...props}>
        {children}
    </Link>
);
