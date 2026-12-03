import type { ReactNode } from "react";

type SectionHeadingProps = {
    eyebrow: string;
    title: ReactNode;
    description?: ReactNode;
    align?: "left" | "center";
    id?: string;
};

export const Eyebrow = ({ children }: { children: ReactNode }) => (
    <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-soft">
        {children}
    </span>
);

const SectionHeading = ({ eyebrow, title, description, align = "left", id }: SectionHeadingProps) => {
    const centered = align === "center";

    return (
        <div className={`flex flex-col gap-4 ${centered ? "items-center text-center" : "items-start"}`}>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 id={id} className="max-w-2xl text-3xl font-semibold tracking-tight text-balance text-fg sm:text-4xl">
                {title}
            </h2>
            {description && (
                <p className={`max-w-2xl text-base leading-relaxed text-pretty text-fg-muted ${centered ? "mx-auto" : ""}`}>
                    {description}
                </p>
            )}
        </div>
    );
};

export default SectionHeading;
