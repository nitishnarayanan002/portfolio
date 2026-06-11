import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, MapPin, Sparkles } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function Hero() {
    const [tagIdx, setTagIdx] = useState(0);

    useEffect(() => {
        const t = setInterval(() => {
            setTagIdx((i) => (i + 1) % profile.taglines.length);
        }, 2600);
        return () => clearInterval(t);
    }, []);

    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: "smooth" });
    };

    return (
        <section
            id="hero"
            data-testid="hero-section"
            className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
        >
            {/* Big bg word */}
            <div
                aria-hidden
                className="pointer-events-none absolute -bottom-10 -right-10 select-none font-display font-black text-[28vw] leading-none text-ink-900/40 tracking-tightest hidden sm:block"
            >
                SE
            </div>

            <div className="max-w-7xl w-full mx-auto px-6 md:px-10 lg:px-16 relative z-10">
                <div className="grid grid-cols-12 gap-6 lg:gap-12 items-end">
                    {/* Left content */}
                    <div className="col-span-12 lg:col-span-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            className="flex items-center gap-3 mb-8"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full rounded-full bg-amber opacity-75 animate-ping"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber"></span>
                            </span>
                            <span className="label-mono text-ink-400">
                                Solution Engineering · Bengaluru · Infobip
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                            data-testid="hero-name"
                            className="font-display font-black tracking-tightest leading-[0.85] text-ink-100 text-[16vw] sm:text-[12vw] lg:text-[8.5vw]"
                        >
                            Nitish
                            <br />
                            <span className="text-ink-400">Narayanan.</span>
                        </motion.h1>

                        {/* Rotating tagline */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4"
                        >
                            <span className="label-mono text-amber">
                                Currently
                            </span>
                            <div className="relative h-7 overflow-hidden">
                                {profile.taglines.map((t, i) => (
                                    <motion.div
                                        key={i}
                                        animate={{
                                            y: tagIdx === i ? 0 : "-110%",
                                            opacity: tagIdx === i ? 1 : 0,
                                        }}
                                        transition={{
                                            duration: 0.5,
                                            ease: [0.16, 1, 0.3, 1],
                                        }}
                                        className="absolute font-body text-lg sm:text-xl text-ink-100 whitespace-nowrap"
                                    >
                                        {t}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.7 }}
                            className="mt-10 max-w-2xl text-ink-400 text-base sm:text-lg leading-relaxed"
                        >
                            Enterprise SaaS leader with{" "}
                            <span className="text-ink-100">10+ years</span> driving
                            measurable customer outcomes. I lead the{" "}
                            <span className="text-ink-100">
                                Solution Engineering Chapter at Infobip
                            </span>
                            , designing CPaaS, Generative & Agentic AI solutions
                            for enterprises across healthcare, automotive and
                            retail.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.65, duration: 0.7 }}
                            className="mt-10 flex flex-wrap items-center gap-4"
                        >
                            <button
                                data-testid="hero-cta-portfolio"
                                onClick={() => scrollTo("portfolio")}
                                className="group inline-flex items-center gap-3 bg-amber text-ink-950 px-6 py-4 font-mono text-xs uppercase tracking-[0.22em] font-semibold hover:bg-amber-hover transition-colors"
                            >
                                <Sparkles className="h-4 w-4" />
                                Explore AI Portfolio
                                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
                            </button>
                            <button
                                data-testid="hero-cta-contact"
                                onClick={() => scrollTo("contact")}
                                className="group inline-flex items-center gap-2 px-6 py-4 border border-ink-700 text-ink-100 font-mono text-xs uppercase tracking-[0.22em] hover:border-amber hover:text-amber transition-colors"
                            >
                                Let&apos;s Talk
                                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                            </button>
                            <div className="flex items-center gap-2 text-ink-500 font-mono text-xs uppercase tracking-[0.2em] ml-2">
                                <MapPin className="h-3.5 w-3.5" />
                                {profile.location}
                            </div>
                        </motion.div>
                    </div>

                    {/* Right portrait */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        className="col-span-12 lg:col-span-4 relative"
                    >
                        <div className="relative aspect-[3/4] w-full max-w-sm mx-auto lg:max-w-none">
                            <div className="absolute -top-3 -left-3 right-3 bottom-3 border border-amber/40 z-0"></div>
                            <div className="absolute inset-0 overflow-hidden bg-ink-900 z-10">
                                <img
                                    src={profile.photo}
                                    alt="Nitish Narayanan portrait"
                                    data-testid="hero-photo"
                                    className="w-full h-full object-cover transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent pointer-events-none"></div>
                            </div>
                            <div className="absolute -bottom-4 left-4 right-4 z-20 flex items-center justify-between bg-ink-950 border border-ink-800 px-3 py-2">
                                <span className="label-mono text-ink-400">
                                    Infobip · BLR
                                </span>
                                <span className="label-mono text-amber">
                                    SE Chapter Lead
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll hint */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 1 }}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ink-500"
            >
                <span className="label-mono">Scroll</span>
                <div className="w-px h-10 bg-gradient-to-b from-amber to-transparent"></div>
            </motion.div>
        </section>
    );
}
