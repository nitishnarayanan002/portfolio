import { motion } from "framer-motion";
import { caseStudies } from "@/data/portfolio";

function BrandMark({ logo, client }) {
    if (logo) {
        return (
            <div className="h-10 w-10 flex items-center justify-center border border-ink-700 bg-ink-950 p-1.5 shrink-0">
                <img
                    src={logo}
                    alt={`${client} logo`}
                    className="h-full w-full object-contain"
                    onError={(e) => {
                        e.currentTarget.style.display = "none";
                    }}
                />
            </div>
        );
    }
    return (
        <div className="h-10 w-10 flex items-center justify-center border border-ink-700 bg-ink-950 shrink-0">
            <span className="font-display font-black text-amber text-sm">
                {client
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
            </span>
        </div>
    );
}

export default function CaseStudies() {
    return (
        <section
            id="case-studies"
            data-testid="case-studies-section"
            className="section relative"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-16"
                >
                    <div className="label-mono text-amber mb-3">
                        03 · Featured Enterprise Work
                    </div>
                    <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tightest leading-[0.9] text-ink-100 max-w-3xl">
                        Solutions deployed.
                        <br />
                        <span className="text-ink-400">Outcomes delivered.</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink-800 border border-ink-800">
                    {caseStudies.map((c, i) => (
                        <motion.article
                            key={c.client}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.6, delay: i * 0.06 }}
                            data-testid={`case-study-${i}`}
                            className="group bg-ink-950 p-7 md:p-8 hover:bg-ink-900 transition-colors relative overflow-hidden flex flex-col"
                        >
                            <div className="absolute top-5 right-5 label-mono text-ink-600 group-hover:text-amber transition-colors">
                                0{i + 1}
                            </div>

                            <div className="flex items-center gap-3 mb-5">
                                <BrandMark logo={c.logo} client={c.client} />
                                <div>
                                    <div className="label-mono text-amber leading-tight">
                                        {c.vertical}
                                    </div>
                                    <h3 className="font-display font-black text-2xl text-ink-100 tracking-tight leading-tight mt-0.5">
                                        {c.client}
                                    </h3>
                                </div>
                            </div>

                            <div className="space-y-4 flex-1">
                                <div>
                                    <div className="label-mono text-ink-500 mb-1">
                                        Challenge
                                    </div>
                                    <p className="text-ink-300 leading-relaxed text-sm">
                                        {c.problem}
                                    </p>
                                </div>
                                <div>
                                    <div className="label-mono text-ink-500 mb-1">
                                        Solution
                                    </div>
                                    <p className="text-ink-300 leading-relaxed text-sm">
                                        {c.solution}
                                    </p>
                                </div>
                                <div className="pt-3 border-t border-ink-800">
                                    <div className="label-mono text-amber mb-1">
                                        Outcome
                                    </div>
                                    <p className="text-ink-100 font-medium leading-relaxed text-sm">
                                        {c.outcome}
                                    </p>
                                </div>
                            </div>

                            <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-amber group-hover:w-full transition-all duration-700"></div>
                        </motion.article>
                    ))}

                    {/* And many more... */}
                    <motion.article
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.6, delay: caseStudies.length * 0.06 }}
                        data-testid="case-study-more"
                        className="group bg-ink-950 p-7 md:p-8 hover:bg-ink-900 transition-colors relative overflow-hidden flex flex-col items-start justify-center min-h-[280px]"
                    >
                        <div className="label-mono text-amber mb-4">
                            And counting
                        </div>
                        <h3 className="font-display font-black text-3xl sm:text-4xl text-ink-100 tracking-tightest leading-[0.95]">
                            many
                            <br />
                            more
                            <span className="text-amber animate-pulse">…</span>
                        </h3>
                        <p className="mt-5 text-ink-400 text-sm leading-relaxed max-w-[16rem]">
                            Hundreds of deployments across healthcare, retail,
                            automotive and BFSI — happy to walk you through the
                            ones most relevant to your business.
                        </p>
                        <button
                            onClick={() => {
                                const el = document.getElementById("contact");
                                if (el)
                                    window.scrollTo({
                                        top: el.offsetTop - 70,
                                        behavior: "smooth",
                                    });
                            }}
                            data-testid="case-study-more-cta"
                            className="mt-6 label-mono text-amber border-b border-amber/40 hover:border-amber pb-0.5 inline-flex items-center gap-2"
                        >
                            Ask me about more →
                        </button>
                        <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-amber group-hover:w-full transition-all duration-700"></div>
                    </motion.article>
                </div>
            </div>
        </section>
    );
}
