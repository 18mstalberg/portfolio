import { getTech } from "../../lib/tech";

type TechChipProps = {
    name: string;
    size?: "sm" | "md";
};

/** Pill with a brand-coloured icon. Used for skills and project stacks. */
const TechChip = ({ name, size = "sm" }: TechChipProps) => {
    const tech = getTech(name);
    const Icon = tech.icon;

    return (
        <span
            title={tech.hint}
            className={`inline-flex items-center gap-2 rounded-lg border border-line bg-white/[0.03] text-fg-muted transition-colors hover:border-line-strong hover:text-fg ${
                size === "md" ? "px-3 py-1.5 text-sm" : "px-2.5 py-1 text-xs"
            }`}
        >
            <Icon aria-hidden className={size === "md" ? "size-4 shrink-0" : "size-3.5 shrink-0"} style={{ color: tech.color }} />
            <span className="font-medium">{tech.name}</span>
            {tech.detail && <span className="text-fg-subtle">{tech.detail}</span>}
        </span>
    );
};

export default TechChip;
