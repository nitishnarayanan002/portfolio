import { motion } from "framer-motion";
import { Award, GraduationCap, ScrollText, Languages } from "lucide-react";
import {
    education,
    certifications,
    awards,
    languages,
} from "@/data/portfolio";

export default function Education() {
    return (
        <section
            id="education"
            data-testid="education-section"
            className="section bg-ink-950 relative"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-14"
                >
                    <div className="label-mono text-amber mb-3">
                        07 · Education, Awards & More
                    </div>
                    <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tightest leading-[0.9] text-ink-100">
                        The foundation.
                    </h2>
                </motion.div>

                <div className="grid grid-cols-12 gap-6 lg:gap-10">
                    {/* Education */}
                    <div className="col-span-12 lg:col-span-7">
                        <div className="flex items-center gap-3 mb-6">
                            <GraduationCap className="h-5 w-5 text-amber" />
                            <span className="label-mono text-ink-300">
                                Education
                            </span>
                        </div>
                        <div className="border-t border-ink-800">
                            {education.map((e, i) => (
                                <motion.div
                                    key={e.school}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: i * 0.08 }}
                                    data-testid={`edu-${i}`}
                                    className="py-6 border-b border-ink-800 group hover:bg-ink-900/40 transition-colors -mx-4 px-4"
                                >
                                    <div className="flex items-start justify-between gap-6">
                                        <div className="max-w-xl">
                                            <h3 className="font-display font-bold text-lg sm:text-xl text-ink-100 group-hover:text-amber transition-colors">
                                                {e.degree}
                                            </h3>
                                            <p className="mt-1 text-ink-400">
                                                {e.school}
                                                {e.sub && (
                                                    <span className="text-ink-500">
                                                        {" "}
                                                        · {e.sub}
                                                    </span>
                                                )}
                                            </p>
                                        </div>
                                        <span className="label-mono text-ink-500 shrink-0 whitespace-nowrap mt-1">
                                            {e.period}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Certifications */}
                        <div className="mt-14">
                            <div className="flex items-center gap-3 mb-6">
                                <ScrollText className="h-5 w-5 text-amber" />
                                <span className="label-mono text-ink-300">
                                    Certifications
                                </span>
                            </div>
                            <ul className="border-t border-ink-800">
                                {certifications.map((c, i) => (
                                    <motion.li
                                        key={c}
                                        initial={{ opacity: 0, y: 12 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.4,
                                            delay: i * 0.05,
                                        }}
                                        data-testid={`cert-${i}`}
                                        className="flex items-start gap-3 py-4 border-b border-ink-800 text-ink-300"
                                    >
                                        <span className="label-mono text-amber mt-1.5">
                                            ▸
                                        </span>
                                        <span>{c}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Awards + Languages */}
                    <div className="col-span-12 lg:col-span-5 space-y-12">
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <Award className="h-5 w-5 text-amber" />
                                <span className="label-mono text-ink-300">
                                    Awards
                                </span>
                            </div>
                            <div className="space-y-4">
                                {awards.map((a, i) => (
                                    <motion.div
                                        key={`${a.title}-${a.year}`}
                                        initial={{ opacity: 0, y: 16 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.5,
                                            delay: i * 0.08,
                                        }}
                                        data-testid={`award-${i}`}
                                        className="border border-ink-800 p-5 hover:border-amber/50 transition-colors group"
                                    >
                                        <div className="flex items-baseline justify-between">
                                            <h4 className="font-display font-bold text-ink-100 text-lg group-hover:text-amber transition-colors">
                                                {a.title}
                                            </h4>
                                            <span className="label-mono text-amber">
                                                {a.year}
                                            </span>
                                        </div>
                                        <p className="mt-1 text-ink-400 text-sm">
                                            {a.org}
                                        </p>
                                        <p className="mt-2 text-ink-500 text-sm leading-relaxed">
                                            {a.note}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <Languages className="h-5 w-5 text-amber" />
                                <span className="label-mono text-ink-300">
                                    Languages
                                </span>
                            </div>
                            <div className="grid grid-cols-2 gap-px bg-ink-800 border border-ink-800">
                                {languages.map((l, i) => (
                                    <motion.div
                                        key={l.name}
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.4,
                                            delay: i * 0.05,
                                        }}
                                        data-testid={`lang-${i}`}
                                        className="bg-ink-950 p-4 hover:bg-ink-900 transition-colors"
                                    >
                                        <div className="font-display font-bold text-ink-100">
                                            {l.name}
                                        </div>
                                        <div className="label-mono text-ink-500 mt-1">
                                            {l.level}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
