import type { IconType } from "react-icons";
import {
  LuBlocks,
  LuCloudCog,
  LuCode,
  LuDatabase,
  LuShieldCheck,
  LuWrench,
} from "react-icons/lu";
import { skillCategories } from "../../data/resume";
import { trackPointer } from "../../lib/pointer";
import { getTech } from "../../lib/tech";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import TechChip from "../ui/TechChip";

const CATEGORY_META: Record<string, { icon: IconType; span: string }> = {
  Languages: { icon: LuCode, span: "lg:col-span-3" },
  "Frameworks & APIs": { icon: LuBlocks, span: "lg:col-span-3" },
  "Cloud & Infrastructure": { icon: LuCloudCog, span: "lg:col-span-3" },
  "IT & Systems": { icon: LuShieldCheck, span: "lg:col-span-3" },
  "Databases & Platforms": { icon: LuDatabase, span: "lg:col-span-3" },
  "Engineering Practices & Tools": { icon: LuWrench, span: "lg:col-span-3" },
};

/** A skill with a parenthetical (e.g. AWS services) gets a full-width row with the details listed underneath. */
const DetailedSkill = ({ name }: { name: string }) => {
  const tech = getTech(name);
  const Icon = tech.icon;
  return (
    <li className="w-full rounded-xl border border-line bg-white/[0.03] p-3">
      <div className="flex items-center gap-2 text-sm font-medium text-fg">
        <Icon className="size-4" style={{ color: tech.color }} aria-hidden />
        {tech.name}
      </div>
      <ul className="mt-2.5 flex flex-wrap gap-1.5">
        {tech.detail?.split(" · ").map((d) => (
          <li
            key={d}
            className="rounded-md bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-fg-muted"
          >
            {d}
          </li>
        ))}
      </ul>
    </li>
  );
};

const Skills = () => (
  <section
    id="skills"
    aria-labelledby="skills-title"
    className="relative py-20 sm:py-28"
  >
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <Reveal>
        <SectionHeading
          id="skills-title"
          eyebrow="Skills"
          title="The stack I build with and skills I bring."
          description="Languages, frameworks, and infrastructure I've used to ship production systems, plus the Microsoft 365, networking and support work that keeps a business running."
        />
      </Reveal>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {skillCategories.map((category, i) => {
          const meta = CATEGORY_META[category.title] ?? {
            icon: LuCode,
            span: "lg:col-span-2",
          };
          const Icon = meta.icon;
          return (
            <Reveal key={category.title} delay={i * 60} className={meta.span}>
              <div
                onPointerMove={trackPointer}
                className="card spotlight h-full rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="icon-tile size-9">
                      <Icon className="size-[18px]" aria-hidden />
                    </span>
                    <h3 className="font-semibold tracking-tight text-fg">
                      {category.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-fg-subtle">
                    {String(category.skills.length).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {category.skills.map((skill) =>
                    getTech(skill).detail ? (
                      <DetailedSkill key={skill} name={skill} />
                    ) : (
                      <li key={skill}>
                        <TechChip name={skill} size="md" />
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default Skills;
