import { motion } from "framer-motion";

const items = [
    "Solution Engineering",
    "Agentic AI",
    "Conversational CX",
    "CPaaS",
    "Generative AI",
    "WhatsApp Business",
    "Outcome Selling",
    "Healthcare CX",
    "Automotive CX",
    "Retail CX",
    "Claude Code",
    "GTM Strategy",
];

export default function Marquee() {
    const doubled = [...items, ...items];
    return (
        <div className="border-y border-ink-800 bg-ink-950 py-6 overflow-hidden relative">
            <div className="marquee-track">
                {doubled.map((t, i) => (
                    <motion.div
                        key={i}
                        className="flex items-center gap-8 px-8 shrink-0"
                    >
                        <span className="font-display font-black text-3xl sm:text-4xl text-ink-100 whitespace-nowrap">
                            {t}
                        </span>
                        <span className="text-amber font-mono">✦</span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
