import { LuCodeXml } from "react-icons/lu";
import { Link } from "react-router";
import { profile } from "../../data/profile";

const Logo = () => (
    <Link to="/" className="group inline-flex items-center gap-3" aria-label={`${profile.name}, home`}>
        <span className="icon-tile size-9 transition-transform duration-300 group-hover:-rotate-6">
            <LuCodeXml className="size-[18px]" aria-hidden />
        </span>
        <span className="flex flex-col whitespace-nowrap leading-tight">
            <span className="text-[15px] font-semibold tracking-tight text-fg">{profile.name}</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle">{profile.role}</span>
        </span>
    </Link>
);

export default Logo;
