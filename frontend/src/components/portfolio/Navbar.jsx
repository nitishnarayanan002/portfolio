import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { profile } from "@/data/portfolio";

const links = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "case-studies", label: "Case Studies" },
    { id: "claude-studio", label: "Claude Studio" },
    { id: "portfolio", label: "AI Portfolio" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState("");

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 12);
            const sections = links.map((l) => document.getElementById(l.id));
            const pos = window.scrollY + 120;
            for (let i = sections.length - 1; i >= 0; i--) {
                const s = sections[i];
                if (s && s.offsetTop <= pos) {
                    setActive(links[i].id);
                    break;
                }
            }
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const scrollTo = (id) => {
        setOpen(false);
        const el = document.getElementById(id);
        if (el) {
            window.scrollTo({
                top: el.offsetTop - 70,
                behavior: "smooth",
            });
        }
    };

    return (
        <motion.header
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            data-testid="site-navbar"
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled
                    ? "bg-ink-950/75 backdrop-blur-xl border-b border-ink-800/60"
                    : "bg-transparent"
            }`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 flex items-center justify-between h-16">
                <button
                    data-testid="nav-logo"
                    onClick={() => scrollTo("hero")}
                    className="flex items-center gap-2 group"
                >
                    <span className="font-display text-xl font-black tracking-tightest text-ink-100">
                        Nitish
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber group-hover:text-ink-100 transition-colors">
                        ·NN·
                    </span>
                </button>

                <nav className="hidden lg:flex items-center gap-1">
                    {links.map((l) => (
                        <button
                            key={l.id}
                            data-testid={`nav-link-${l.id}`}
                            onClick={() => scrollTo(l.id)}
                            className={`px-3 py-2 text-[13px] font-mono uppercase tracking-[0.18em] transition-colors ${
                                active === l.id
                                    ? "text-amber"
                                    : "text-ink-400 hover:text-ink-100"
                            }`}
                        >
                            {l.label}
                        </button>
                    ))}
                    <a
                        data-testid="nav-resume-cta"
                        href={profile.resume}
                        download
                        className="ml-4 inline-flex items-center gap-2 border border-amber text-amber px-4 py-2 font-mono text-[12px] uppercase tracking-[0.2em] hover:bg-amber hover:text-ink-950 transition-colors"
                    >
                        <Download className="h-3.5 w-3.5" />
                        Resume
                    </a>
                </nav>

                <button
                    data-testid="nav-mobile-toggle"
                    className="lg:hidden text-ink-100 p-2"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                >
                    {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>

            {/* Mobile menu */}
            {open && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="lg:hidden bg-ink-950/95 border-t border-ink-800 backdrop-blur-xl"
                >
                    <div className="px-6 py-6 flex flex-col gap-1">
                        {links.map((l) => (
                            <button
                                key={l.id}
                                data-testid={`nav-mobile-link-${l.id}`}
                                onClick={() => scrollTo(l.id)}
                                className="text-left py-3 font-mono text-sm uppercase tracking-[0.22em] text-ink-300 hover:text-amber transition-colors border-b border-ink-800/60"
                            >
                                {l.label}
                            </button>
                        ))}
                        <a
                            data-testid="nav-mobile-resume"
                            href={profile.resume}
                            download
                            className="mt-4 inline-flex items-center justify-center gap-2 border border-amber text-amber px-4 py-3 font-mono text-xs uppercase tracking-[0.2em]"
                        >
                            <Download className="h-4 w-4" />
                            Download Resume
                        </a>
                    </div>
                </motion.div>
            )}
        </motion.header>
    );
}
