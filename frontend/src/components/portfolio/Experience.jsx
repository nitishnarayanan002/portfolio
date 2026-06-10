import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, ChevronRight } from "lucide-react";
import { experiences } from "@/data/portfolio";

export default function Experience() {
    const [active, setActive] = useState(0);

    return (
        <section
            id="experience"
            data-testid="experience-section"
            className="section bg-ink-950 relative"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="flex items-end justify-between flex-wrap gap-6 mb-16"
                >
                    <div>
                        <div className="label-mono text-amber mb-3">
                            02 · Experience
                        </div>
                        <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tightest leading-[0.9] text-ink-100">
                            A career compounding
                            <br />
                            in <span className="text-amber">customer value.</span>
                        </h2>
                    </div>
                    <p className="text-ink-400 max-w-sm font-body">
                        Seven roles. One throughline — building frameworks that
                        turn enterprise complexity into measurable outcomes.
                    </p>
                </motion.div>

                <div className="grid grid-cols-12 gap-6 lg:gap-10">
                    {/* Left rail timeline */}
                    <div className="col-span-12 lg:col-span-5">
                        <div className="relative">
                            <div className="absolute left-3 top-2 bottom-2 w-px bg-ink-800"></div>
                            {experiences.map((e, i) => (
                                <motion.button
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: i * 0.05 }}
                                    data-testid={`experience-tab-${i}`}
                                    onClick={() => setActive(i)}
                                    className={`relative w-full text-left pl-10 pr-4 py-4 group transition-colors ${
                                        active === i
                                            ? "bg-ink-900"
                                            : "hover:bg-ink-900/40"
                                    }`}
                                >
                                    <span
                                        className={`absolute left-1.5 top-6 h-3 w-3 border-2 transition-all ${
                                            active === i
                                                ? "bg-amber border-amber scale-110"
                                                : "bg-ink-950 border-ink-700 group-hover:border-amber"
                                        }`}
                                    ></span>
                                    <div className="flex items-baseline justify-between gap-4">
                                        <span
                                            className={`font-display font-bold text-base sm:text-lg ${
                                                active === i
                                                    ? "text-ink-100"
                                                    : "text-ink-300"
                                            }`}
                                        >
                                            {e.role}
                                        </span>
                                        <ChevronRight
                                            className={`h-4 w-4 shrink-0 transition-all ${
                                                active === i
                                                    ? "text-amber translate-x-1"
                                                    : "text-ink-600"
                                            }`}
                                        />
                                    </div>
                                    <div className="mt-1 flex items-center gap-3 label-mono text-ink-500">
                                        <span>{e.company}</span>
                                        <span>·</span>
                                        <span>{e.period}</span>
                                    </div>
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Right detail */}
                    <div className="col-span-12 lg:col-span-7">
                        <motion.div
                            key={active}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            data-testid="experience-detail"
                            className="border border-ink-800 bg-ink-900/40 p-6 sm:p-8 lg:p-10 lg:sticky lg:top-28"
                        >
                            <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
                                <span className="label-mono text-amber">
                                    {experiences[active].company}
                                </span>
                                <div className="flex items-center gap-2 label-mono text-ink-500">
                                    <MapPin className="h-3 w-3" />
                                    {experiences[active].location}
                                </div>
                            </div>
                            <h3 className="font-display font-black text-2xl sm:text-3xl tracking-tight text-ink-100 leading-tight">
                                {experiences[active].role}
                            </h3>
                            <div className="mt-2 label-mono text-ink-500">
                                {experiences[active].period}
                            </div>

                            <ul className="mt-6 space-y-3">
                                {experiences[active].bullets.map((b, j) => (
                                    <motion.li
                                        key={j}
                                        initial={{ opacity: 0, x: -8 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{
                                            duration: 0.4,
                                            delay: 0.1 + j * 0.05,
                                        }}
                                        className="flex gap-3 text-ink-300 leading-relaxed"
                                    >
                                        <span className="text-amber mt-2.5 h-px w-3 bg-amber shrink-0"></span>
                                        <span>{b}</span>
                                    </motion.li>
                                ))}
                            </ul>

                            <div className="mt-7 flex flex-wrap gap-2">
                                {experiences[active].tags.map((t) => (
                                    <span
                                        key={t}
                                        className="label-mono px-2.5 py-1.5 border border-ink-700 text-ink-300"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
