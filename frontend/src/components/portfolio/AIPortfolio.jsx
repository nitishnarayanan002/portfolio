import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Github, Star } from "lucide-react";
import { projects, profile } from "@/data/portfolio";

export default function AIPortfolio() {
    return (
        <section
            id="portfolio"
            data-testid="portfolio-section"
            className="section bg-ink-950 relative"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="flex items-end justify-between flex-wrap gap-6 mb-14"
                >
                    <div>
                        <div className="label-mono text-amber mb-3">
                            05 · AI Portfolio
                        </div>
                        <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tightest leading-[0.9] text-ink-100">
                            Built with curiosity.
                            <br />
                            <span className="text-ink-400">
                                Shipped on GitHub.
                            </span>
                        </h2>
                        <p className="mt-5 max-w-xl text-ink-400 leading-relaxed">
                            A working portfolio from my Executive PG in ML & AI
                            at IIIT Bangalore plus side experiments — covering
                            forecasting, RAG, semantic search, NER, computer
                            vision and risk analytics.
                        </p>
                    </div>
                    <a
                        data-testid="portfolio-github-link"
                        href={profile.contact.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 border border-ink-700 hover:border-amber px-4 py-3 font-mono text-xs uppercase tracking-[0.2em] text-ink-100 hover:text-amber transition-colors"
                    >
                        <Github className="h-4 w-4" />
                        github.com/nitishnarayanan002
                        <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                </motion.div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 md:gap-5">
                    {projects.map((p, i) => {
                        const colSpan = p.featured
                            ? p.size === "lg"
                                ? "md:col-span-6 lg:col-span-7"
                                : "md:col-span-6 lg:col-span-5"
                            : "md:col-span-3 lg:col-span-4";
                        const rowSpan = p.featured ? "lg:row-span-2" : "";
                        return (
                            <motion.a
                                key={p.name}
                                href={p.url}
                                target="_blank"
                                rel="noreferrer"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.6, delay: i * 0.05 }}
                                data-testid={`project-card-${i}`}
                                className={`group relative border border-ink-800 bg-ink-900/40 p-6 lg:p-7 hover:border-amber/60 hover:bg-ink-900 transition-all lift overflow-hidden ${colSpan} ${rowSpan}`}
                            >
                                {p.featured && (
                                    <div className="absolute top-4 right-4 flex items-center gap-1.5 label-mono text-amber bg-amber/10 border border-amber/30 px-2 py-1">
                                        <Star className="h-3 w-3 fill-amber" />
                                        Featured
                                    </div>
                                )}

                                <div className="label-mono text-ink-500 mb-3">
                                    /{p.language.toLowerCase().replace(/\s/g, "-")}
                                </div>

                                <h3
                                    className={`font-display font-extrabold leading-tight text-ink-100 group-hover:text-amber transition-colors ${
                                        p.featured
                                            ? "text-2xl lg:text-3xl"
                                            : "text-xl"
                                    }`}
                                >
                                    {p.name}
                                </h3>

                                <p
                                    className={`mt-3 text-ink-400 leading-relaxed ${
                                        p.featured ? "text-base" : "text-sm"
                                    }`}
                                >
                                    {p.description}
                                </p>

                                <div className="mt-5 flex flex-wrap gap-1.5">
                                    {p.topics.slice(0, p.featured ? 7 : 4).map((t) => (
                                        <span
                                            key={t}
                                            className="label-mono px-2 py-1 border border-ink-700 text-ink-400 group-hover:border-ink-600 group-hover:text-ink-200 transition-colors"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-6 flex items-center justify-between pt-4 border-t border-ink-800 group-hover:border-amber/30 transition-colors">
                                    <span className="flex items-center gap-2 label-mono text-ink-500 group-hover:text-amber transition-colors">
                                        <Code2 className="h-3.5 w-3.5" />
                                        View source
                                    </span>
                                    <ArrowUpRight className="h-5 w-5 text-ink-500 group-hover:text-amber transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </div>
                            </motion.a>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
