"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight, Download } from "lucide-react";

export default function Hero() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0, filter: "blur(10px)" },
        visible: { y: 0, opacity: 1, filter: "blur(0px)" },
    };

    return (
        <section className="relative min-h-[80vh] flex items-center justify-center pt-20 px-4 md:px-0">
            {/* Spotlight Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] opacity-20 -z-10" />

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="relative max-w-4xl w-full"
            >
                <div className="relative z-10 flex flex-col items-center text-center space-y-8">
                    <motion.div variants={itemVariants} className="space-y-4">
                        <span className="px-4 py-2 rounded-full glass border border-white/10 text-primary-light font-medium tracking-widest uppercase text-xs">
                            Available for new opportunities
                        </span>
                        <h1 className="text-6xl md:text-8xl font-bold leading-tight tracking-tight">
                            <span className="text-white">K. </span>
                            <span className="text-gradient">Sai Kumar</span>
                        </h1>
                    </motion.div>

                    <motion.h2 variants={itemVariants} className="text-2xl md:text-3xl text-slate-300 font-light max-w-2xl">
                        Building <span className="text-white font-medium italic">digital experiences</span> with purpose and precision.
                    </motion.h2>

                    <motion.p variants={itemVariants} className="max-w-2xl text-slate-400 leading-relaxed text-lg font-light">
                        MCA Student & Aspiring Software Developer. Specializing in building modern web applications with a focus on performance and user experience.
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-5 pt-4">
                        <button
                            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                            className="group relative px-8 py-4 bg-white text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                View Portfolio <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-0" />
                        </button>

                        <a
                            href="/resume.docx"
                            download
                            className="px-8 py-4 glass text-white font-semibold rounded-full hover:bg-white/10 transition-all border border-white/10 flex items-center gap-2 active:scale-95"
                        >
                            Curriculum Vitae <Download size={18} />
                        </a>
                    </motion.div>

                    <motion.div variants={itemVariants} className="flex items-center gap-8 pt-6">
                        <a href="#" className="text-slate-400 hover:text-primary transition-colors hover:scale-110">
                            <Github size={24} />
                        </a>
                        <a href="#" className="text-slate-400 hover:text-secondary transition-colors hover:scale-110">
                            <Linkedin size={24} />
                        </a>
                        <a href="#" className="text-slate-400 hover:text-accent transition-colors hover:scale-110">
                            <Mail size={24} />
                        </a>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}
