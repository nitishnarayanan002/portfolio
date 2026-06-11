import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { profile, metrics } from "@/data/portfolio";

function Counter({ value, suffix }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.6 });
    const mv = useMotionValue(0);
    const spring = useSpring(mv, { stiffness: 60, damping: 18 });
    const display = useTransform(spring, (latest) => Math.round(latest).toString());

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

export default function About() {
    return (
        <section
            id="about"
            data-testid="about-section"
            className="section relative"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
                <div className="grid grid-cols-12 gap-8 lg:gap-16">
                    {/* Section label */}
                    <div className="col-span-12 lg:col-span-3">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="sticky top-28"
                        >
                            <div className="label-mono text-amber mb-4">
                                01 · About
                            </div>
                            <h2 className="font-display font-black text-4xl sm:text-5xl tracking-tightest leading-none text-ink-100">
                                Hands on the keyboard.
                                <br />
                                Eyes on the
                                <br />
                                <span className="text-amber">outcome.</span>
                            </h2>
                        </motion.div>
                    </div>

                    {/* Long summary */}
                    <div className="col-span-12 lg:col-span-9">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="text-ink-300 text-lg sm:text-xl leading-relaxed font-body max-w-3xl"
                        >
                            {profile.longSummary}
                        </motion.p>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            className="mt-6 text-ink-400 text-base sm:text-lg leading-relaxed max-w-3xl"
                        >
                            I design AI-powered customer engagement solutions
                            using Generative AI, Agentic AI, WhatsApp Business
                            and omnichannel platforms. I personally prototype
                            with{" "}
                            <span className="text-ink-100">Claude Code</span> —
                            building SE performance dashboards and automated
                            reporting — and coach my team to ship the same way.
                            I&apos;ve completed an Executive PG in ML &amp; AI at{" "}
                            <span className="text-ink-100">IIIT Bangalore</span>{" "}
                            because SE leaders of the next 5 years need to
                            understand AI architecturally, not just commercially.
                        </motion.p>

                        {/* Metrics grid */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-ink-800 border border-ink-800 mt-16">
                            {metrics.map((m, i) => (
                                <motion.div
                                    key={m.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.4 }}
                                    transition={{
                                        duration: 0.6,
                                        delay: i * 0.08,
                                    }}
                                    data-testid={`metric-${i}`}
                                    className="bg-ink-950 p-6 lg:p-8 group hover:bg-ink-900 transition-colors"
                                >
                                    <div className="font-mono text-amber text-display font-black text-4xl lg:text-5xl tracking-tight">
                                        <Counter
                                            value={m.value}
                                            suffix={m.suffix}
                                        />
                                    </div>
                                    <div className="mt-4 text-ink-100 text-sm font-medium leading-snug">
                                        {m.label}
                                    </div>
                                    <div className="mt-1 label-mono text-ink-500">
                                        {m.sub}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
