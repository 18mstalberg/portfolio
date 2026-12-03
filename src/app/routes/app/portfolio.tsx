import About from "../../../features/portfolio/components/sections/About";
import Contact from "../../../features/portfolio/components/sections/Contact";
import Experience from "../../../features/portfolio/components/sections/Experience";
import Hero from "../../../features/portfolio/components/sections/Hero";
import Projects from "../../../features/portfolio/components/sections/Projects";
import Skills from "../../../features/portfolio/components/sections/Skills";

const PortfolioRoute = () => (
    <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
    </main>
);

export default PortfolioRoute;
