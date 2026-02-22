"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-24 relative">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="glass-card p-8 md:p-16 rounded-[40px] max-w-5xl mx-auto relative overflow-hidden"
            >
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-4xl md:text-5xl font-bold">
                            About <span className="text-primary-light">Me</span>
                        </h2>
                        <p className="text-slate-300 text-lg leading-relaxed font-light">
                            I am currently pursuing MCA at Swarnandhra College of Engineering and Technology (2024–2026) with CGPA 7.95. I completed my B.Sc from Atchuta Degree College with CGPA 7.42.
                        </p>
                        {/*
                            Task List for Theme Update:
                            - [x] Research current design and structure
                            - [x] Design new professional color palette and "soft page" transitions
                            - [x] Update `tailwind.config.ts` with new color system
                            - [x] Update `globals.css` with refined styles
                            - [x] Implement path-based or coordinate section transitions
                            - [/] Enhance individual components for a more professional and attractive look
                                - [x] Hero section
                                - [ ] Projects section
                                - [/] Skills section
                            - [ ] Verify everything looks great and works smoothly
                        */}
                        <p className="text-slate-400 text-lg leading-relaxed font-light">
                            I have a strong interest in software development and web technologies. I aim to build efficient, clean and user-friendly applications while continuously upgrading my technical knowledge.
                        </p>
                    </div>

                    <div className="flex flex-col items-center justify-center space-y-8">
                        <div className="relative group">
                            <div className="absolute inset-0 bg-primary blur-[80px] opacity-10 group-hover:opacity-20 transition-opacity" />
                            <motion.div
                                initial={{ scale: 0.8 }}
                                whileInView={{ scale: 1 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 260,
                                    damping: 20,
                                    delay: 0.2
                                }}
                                className="w-48 h-48 rounded-full glass border border-primary/20 flex flex-col items-center justify-center relative z-10"
                            >
                                <span className="text-5xl font-bold text-gradient">
                                    7.95
                                </span>
                                <span className="text-primary-light font-medium uppercase tracking-widest text-xs mt-1">Current CGPA</span>

                                {/* Pulse Effect */}
                                <div className="absolute inset-0 rounded-full border border-primary/30 animate-ping opacity-20" />
                            </motion.div>
                        </div>

                        <div className="glass px-6 py-3 rounded-full border border-white/5 flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
                            <span className="text-sm font-medium text-slate-300">Available for Opportunities</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
