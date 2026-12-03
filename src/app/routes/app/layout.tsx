import { Outlet, ScrollRestoration } from "react-router";
import SiteFooter from "../../../features/portfolio/components/layout/SiteFooter";
import SiteHeader from "../../../features/portfolio/components/layout/SiteHeader";

const SiteLayout = () => (
    <div id="top" className="relative min-h-screen overflow-x-clip">
        {/* Ambient page glow */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[900px]">
            <div className="absolute left-1/2 top-[-300px] h-[700px] w-[1100px] -translate-x-1/2 rounded-full bg-accent/25 blur-[140px]" />
            <div className="absolute right-[-200px] top-[120px] h-[400px] w-[500px] rounded-full bg-glow/10 blur-[120px]" />
        </div>
        <SiteHeader />
        <Outlet />
        <SiteFooter />
        <ScrollRestoration />
    </div>
);

export default SiteLayout;
