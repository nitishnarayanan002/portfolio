import "@/App.css";
import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import Marquee from "@/components/portfolio/Marquee";
import About from "@/components/portfolio/About";
import Experience from "@/components/portfolio/Experience";
import CaseStudies from "@/components/portfolio/CaseStudies";
import ClaudeStudio from "@/components/portfolio/ClaudeStudio";
import AIPortfolio from "@/components/portfolio/AIPortfolio";
import Skills from "@/components/portfolio/Skills";
import EducationSection from "@/components/portfolio/Education";
import Contact from "@/components/portfolio/Contact";

function App() {
    return (
        <div className="App grain">
            <Navbar />
            <main>
                <Hero />
                <Marquee />
                <About />
                <Experience />
                <CaseStudies />
                <ClaudeStudio />
                <AIPortfolio />
                <Skills />
                <EducationSection />
                <Contact />
            </main>
        </div>
    );
}

export default App;
