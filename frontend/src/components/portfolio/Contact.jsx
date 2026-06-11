import { motion } from "framer-motion";
import {
    ArrowUpRight,
    Mail,
    Phone,
    Linkedin,
    Github,
    Download,
} from "lucide-react";
import { profile } from "@/data/portfolio";

const channels = [
    {
        key: "email",
        label: "Email",
        value: profile.contact.email,
        href: `mailto:${profile.contact.email}`,
        Icon: Mail,
    },
    {
        key: "linkedin",
        label: "LinkedIn",
        value: "linkedin.com/in/nitish-narayanan",
        href: profile.contact.linkedin,
        Icon: Linkedin,
    },
    {
        key: "github",
        label: "GitHub",
        value: "github.com/nitishnarayanan002",
        href: profile.contact.github,
        Icon: Github,
    },
    {
        key: "phone",
        label: "Phone",
        value: profile.contact.phone,
        href: `tel:${profile.contact.phone.replace(/\s/g, "")}`,
        Icon: Phone,
    },
];

export default function Contact() {
    return (
        <section
            id="contact"
            data-testid="contact-section"
            className="section relative overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="grid grid-cols-12 gap-6 mb-14"
                >
                    <div className="col-span-12">
                        <div className="label-mono text-amber mb-3">
                            08 · Contact
                        </div>
                        <h2 className="font-display font-black tracking-tightest leading-[0.85] text-ink-100 text-[16vw] sm:text-[12vw] lg:text-[10vw]">
                            Let&apos;s
                            <br />
                            <span className="text-amber">talk.</span>
                        </h2>
                    </div>
                </motion.div>

                <div className="grid grid-cols-12 gap-6 lg:gap-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="col-span-12 lg:col-span-5"
                    >
                        <p className="text-ink-300 text-lg leading-relaxed max-w-md">
                            Open to conversations on enterprise AI adoption, SE
                            team building, CPaaS strategy, agentic CX — or any
                            interesting problem at the intersection of
                            technology and customer experience.
                        </p>

                        <p className="mt-6 text-ink-500 text-sm">
                            Whether you&apos;re hiring for SE leadership, AI
                            strategy or want to brainstorm a use case — I reply
                            to every message.
                        </p>

                        <a
                            data-testid="contact-resume-cta"
                            href={profile.resume}
                            download
                            className="mt-10 inline-flex items-center gap-3 bg-amber text-ink-950 px-6 py-4 font-mono text-xs uppercase tracking-[0.22em] font-semibold hover:bg-amber-hover transition-colors group"
                        >
                            <Download className="h-4 w-4" />
                            Download Resume (PDF)
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                    </motion.div>

                    <div className="col-span-12 lg:col-span-7">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-ink-800 border border-ink-800">
                            {channels.map((c, i) => (
                                <motion.a
                                    key={c.key}
                                    href={c.href}
                                    target={c.key === "email" || c.key === "phone" ? undefined : "_blank"}
                                    rel="noreferrer"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ duration: 0.5, delay: i * 0.08 }}
                                    data-testid={`contact-${c.key}`}
                                    className="group relative bg-ink-950 p-6 lg:p-8 hover:bg-ink-900 transition-colors overflow-hidden"
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-center gap-3">
                                            <c.Icon className="h-5 w-5 text-amber" />
                                            <span className="label-mono text-ink-500">
                                                {c.label}
                                            </span>
                                        </div>
                                        <ArrowUpRight className="h-5 w-5 text-ink-600 group-hover:text-amber group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                                    </div>
                                    <div className="mt-6 font-display font-bold text-base sm:text-lg text-ink-100 group-hover:text-amber transition-colors break-all">
                                        {c.value}
                                    </div>
                                </motion.a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer
                data-testid="site-footer"
                className="mt-24 border-t border-ink-800 pt-8"
            >
                <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-8">
                    <div className="label-mono text-ink-500">
                        © {new Date().getFullYear()} Nitish Narayanan · Crafted
                        with focus, framer-motion & a lot of coffee.
                    </div>
                    <div className="flex items-center gap-4">
                        <a
                            data-testid="footer-linkedin"
                            href={profile.contact.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="text-ink-400 hover:text-amber transition-colors"
                        >
                            <Linkedin className="h-4 w-4" />
                        </a>
                        <a
                            data-testid="footer-github"
                            href={profile.contact.github}
                            target="_blank"
                            rel="noreferrer"
                            className="text-ink-400 hover:text-amber transition-colors"
                        >
                            <Github className="h-4 w-4" />
                        </a>
                        <a
                            data-testid="footer-email"
                            href={`mailto:${profile.contact.email}`}
                            className="text-ink-400 hover:text-amber transition-colors"
                        >
                            <Mail className="h-4 w-4" />
                        </a>
                    </div>
                </div>
            </footer>
        </section>
    );
}
