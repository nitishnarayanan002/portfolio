import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { Terminal, ArrowUpRight, Sparkles, Boxes } from "lucide-react";
import { claudeStudio } from "@/data/portfolio";

function Counter({ value, suffix }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.5 });
    const mv = useMotionValue(0);
    const spring = useSpring(mv, { stiffness: 60, damping: 18 });
    const display = useTransform(spring, (l) => Math.round(l).toString());
    useEffect(() => {
        if (inView) mv.set(value);
    }, [inView, value, mv]);
    return (
        <span ref={ref} className="inline-flex items-baseline">
            <motion.span>{display}</motion.span>
            <span>{suffix}</span>
        </span>
    );
}

export default function ClaudeStudio() {
    return (
        <section
            id="claude-studio"
            data-testid="claude-studio-section"
            className="section relative overflow-hidden"
        >
            {/* Background grid */}
            <div
                aria-hidden
                className="absolute inset-0 opacity-[0.05] pointer-events-none"
                style={{
                    backgroundImage:
                        "linear-gradient(to right, #fafafa 1px, transparent 1px), linear-gradient(to bottom, #fafafa 1px, transparent 1px)",
                    backgroundSize: "64px 64px",
                }}
            ></div>

            <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 relative">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-14"
                >
                    <div className="label-mono text-amber mb-3 flex items-center gap-2">
                        <Terminal className="h-3.5 w-3.5" />
                        Claude Code Studio · Personal Builds
                    </div>
                    <div className="grid grid-cols-12 gap-6 items-end">
                        <h2 className="col-span-12 lg:col-span-8 font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tightest leading-[0.9] text-ink-100">
                            I sell what
                            <br />
                            <span className="text-amber">I can build.</span>
                        </h2>
                        <p className="col-span-12 lg:col-span-4 text-ink-400 leading-relaxed">
                            {claudeStudio.intro}
                        </p>
                    </div>
                </motion.div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-ink-800 border border-ink-800 mb-16">
                    {claudeStudio.stats.map((s, i) => (
                        <motion.div
                            key={s.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                            data-testid={`claude-stat-${i}`}
                            className="bg-ink-950 p-6 lg:p-8 hover:bg-ink-900 transition-colors group"
                        >
                            <div className="font-mono text-amber font-black text-3xl lg:text-4xl tracking-tight">
                                <Counter value={s.value} suffix={s.suffix} />
                            </div>
                            <div className="mt-3 label-mono text-ink-400">
                                {s.label}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Skills Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-8 flex items-end justify-between flex-wrap gap-4"
                >
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-ink-100 tracking-tight flex items-center gap-3">
                        <Sparkles className="h-5 w-5 text-amber" />
                        Reusable Claude Skills
                    </h3>
                    <span className="label-mono text-ink-500">
                        Each one is an executable agent in my SDLC
                    </span>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink-800 border border-ink-800 mb-20">
                    {claudeStudio.skills.map((sk, i) => (
                        <motion.div
                            key={sk.slug}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.45, delay: i * 0.04 }}
                            data-testid={`claude-skill-${i}`}
                            className={`relative bg-ink-950 p-6 lg:p-7 hover:bg-ink-900 transition-colors group ${
                                sk.highlight ? "ring-1 ring-inset ring-amber/30" : ""
                            }`}
                        >
                            <div className="flex items-start justify-between gap-3 mb-3">
                                <span className="label-mono text-amber">
                                    {sk.tag}
                                </span>
                                {sk.highlight && (
                                    <span className="label-mono text-[10px] text-amber border border-amber/40 px-1.5 py-0.5">
                                        ★ HIGHLIGHT
                                    </span>
                                )}
                            </div>
                            <div className="font-mono text-xs text-ink-500 mb-1.5">
                                /{sk.slug}
                            </div>
                            <h4 className="font-display font-extrabold text-lg text-ink-100 group-hover:text-amber transition-colors leading-tight">
                                {sk.name}
                            </h4>
                            <p className="mt-3 text-ink-400 text-sm leading-relaxed">
                                {sk.blurb}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Client Deployments */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-8 flex items-end justify-between flex-wrap gap-4"
                >
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-ink-100 tracking-tight flex items-center gap-3">
                        <Boxes className="h-5 w-5 text-amber" />
                        Client deployments built with Claude Code
                    </h3>
                    <span className="label-mono text-ink-500">
                        Shipped end-to-end, ready for handoff
                    </span>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5 mb-20">
                    {claudeStudio.deployments.map((d, i) => (
                        <motion.div
                            key={d.client}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                            data-testid={`claude-deploy-${i}`}
                            className="border border-ink-800 bg-ink-900/30 hover:bg-ink-900 hover:border-amber/50 transition-colors p-6 lg:p-7 lift relative overflow-hidden"
                        >
                            <div className="flex items-baseline justify-between mb-3">
                                <h4 className="font-display font-extrabold text-xl sm:text-2xl text-ink-100 tracking-tight">
                                    {d.client}
                                </h4>
                                <span className="font-mono text-amber text-lg">
                                    {d.items}{" "}
                                    <span className="text-xs text-ink-500">
                                        files
                                    </span>
                                </span>
                            </div>
                            <p className="text-ink-400 text-sm leading-relaxed">
                                {d.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Workspace POCs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="border border-ink-800 bg-ink-900/30 p-6 lg:p-8"
                    data-testid="claude-workspace-block"
                >
                    <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
                        <h3 className="font-display font-extrabold text-xl text-ink-100 tracking-tight flex items-center gap-2">
                            <ArrowUpRight className="h-4 w-4 text-amber" />
                            Workspace POCs & Dashboards
                        </h3>
                        <span className="label-mono text-ink-500">
                            {claudeStudio.atlas.length}+ artefacts · related work
                        </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {claudeStudio.atlas.map((a) => (
                            <span
                                key={a}
                                className="label-mono text-[11px] border border-ink-700 hover:border-amber/60 hover:text-amber transition-colors text-ink-300 px-2.5 py-1.5"
                            >
                                {a}
                            </span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
