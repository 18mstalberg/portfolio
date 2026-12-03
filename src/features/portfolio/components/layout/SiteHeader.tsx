import { useEffect, useState } from "react";
import { LuArrowUpRight, LuMenu, LuX } from "react-icons/lu";
import { Link, useLocation } from "react-router";
import { useActiveSection } from "../../lib/useActiveSection";
import { ButtonLink } from "../ui/Button";
import Logo from "./Logo";

const NAV_ITEMS = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

const SiteHeader = () => {
    const { pathname } = useLocation();
    const onHome = pathname === "/";
    const active = useActiveSection(SECTION_IDS, onHome);
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const solid = scrolled || open;

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
                solid ? "border-b border-line bg-bg/75 backdrop-blur-xl" : "border-b border-transparent"
            }`}
        >
            <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
                <Logo />

                <nav aria-label="Primary" className="hidden md:block">
                    <ul className="flex items-center gap-1 rounded-full border border-line bg-white/[0.02] p-1 shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]">
                        {NAV_ITEMS.map((item) => {
                            const isActive = active === item.id;
                            return (
                                <li key={item.id}>
                                    <Link
                                        to={{ pathname: "/", hash: `#${item.id}` }}
                                        aria-current={isActive ? "true" : undefined}
                                        className={`block rounded-full px-4 py-1.5 text-sm transition-colors ${
                                            isActive
                                                ? "bg-white/[0.07] text-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]"
                                                : "text-fg-muted hover:text-fg"
                                        }`}
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div className="flex items-center gap-2">
                    <div className="hidden sm:block">
                        <ButtonLink to={{ pathname: "/", hash: "#contact" }} className="px-4 py-2">
                            Get in touch
                            <LuArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                        </ButtonLink>
                    </div>
                    <button
                        type="button"
                        onClick={() => setOpen((v) => !v)}
                        aria-expanded={open}
                        aria-controls="mobile-nav"
                        aria-label={open ? "Close menu" : "Open menu"}
                        className="inline-flex size-10 items-center justify-center rounded-xl border border-line text-fg md:hidden"
                    >
                        {open ? <LuX className="size-5" /> : <LuMenu className="size-5" />}
                    </button>
                </div>
            </div>

            {open && (
                <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line px-5 pb-5 md:hidden">
                    <ul className="flex flex-col pt-2">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.id}>
                                <Link
                                    to={{ pathname: "/", hash: `#${item.id}` }}
                                    onClick={() => setOpen(false)}
                                    className="flex items-center justify-between border-b border-line py-3.5 text-base text-fg-muted hover:text-fg"
                                >
                                    {item.label}
                                    <LuArrowUpRight className="size-4 text-fg-subtle" aria-hidden />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
        </header>
    );
};

export default SiteHeader;
