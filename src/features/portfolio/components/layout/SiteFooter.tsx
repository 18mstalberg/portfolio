import { LuArrowUp, LuMail } from "react-icons/lu";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { profile } from "../../data/profile";
import Logo from "./Logo";

const socialLinks = [
    { label: "GitHub", href: profile.github.url, icon: SiGithub },
    { label: "LinkedIn", href: profile.linkedin.url, icon: SiLinkedin },
    { label: "Email", href: `mailto:${profile.email}`, icon: LuMail },
];

const SiteFooter = () => (
    <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
            <Logo />
            <p className="text-sm text-fg-subtle">
                © {new Date().getFullYear()} {profile.name} · {profile.location}
            </p>
            <div className="flex items-center gap-2">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                    <a
                        key={label}
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="inline-flex size-9 items-center justify-center rounded-lg border border-line text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
                    >
                        <Icon className="size-4" aria-hidden />
                    </a>
                ))}
                <a
                    href="#top"
                    aria-label="Back to top"
                    onClick={(e) => {
                        e.preventDefault();
                        window.scrollTo({ top: 0 });
                    }}
                    className="ml-2 inline-flex size-9 items-center justify-center rounded-lg border border-line text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
                >
                    <LuArrowUp className="size-4" aria-hidden />
                </a>
            </div>
        </div>
    </footer>
);

export default SiteFooter;
