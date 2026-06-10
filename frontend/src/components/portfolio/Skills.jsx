import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";

export default function Skills() {
    const groups = Object.entries(skills);
    return (
        <section
            id="skills"
            data-testid="skills-section"
            className="section relative"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-14 grid grid-cols-12 gap-6 items-end"
                >
                    <div className="col-span-12 lg:col-span-8">
                        <div className="label-mono text-amber mb-3">
                            05 · Capabilities
                        </div>
                        <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tightest leading-[0.9] text-ink-100">
                            The toolkit.
                        </h2>
                    </div>
                    <p className="col-span-12 lg:col-span-4 text-ink-400 leading-relaxed">
                        Four capability stacks I pull from when designing
                        enterprise GTM and AI solutions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-ink-800 border border-ink-800">
                    {groups.map(([group, list], gi) => (
                        <motion.div
                            key={group}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.6, delay: gi * 0.1 }}
                            data-testid={`skills-group-${gi}`}
                            className="bg-ink-950 p-7 md:p-10 hover:bg-ink-900/60 transition-colors"
                        >
                            <div className="flex items-baseline justify-between mb-6">
                                <h3 className="font-display font-black text-2xl text-ink-100 tracking-tight">
                                    {group}
                                </h3>
                                <span className="label-mono text-ink-600">
                                    0{gi + 1}/0{groups.length}
                                </span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {list.map((s, i) => (
                                    <motion.span
                                        key={s}
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.3,
                                            delay: gi * 0.1 + i * 0.03,
                                        }}
                                        className="group cursor-default font-mono text-xs sm:text-[13px] px-3 py-2 border border-ink-700 text-ink-200 hover:border-amber hover:text-amber hover:bg-amber/5 transition-all"
                                    >
                                        {s}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
