"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Github, Linkedin, Mail, Heart } from "lucide-react";

export default function Footer() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <footer className="relative mt-20 pt-20 pb-10 overflow-hidden">
            {/* Scroll Progress Indicator */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-secondary to-accent origin-left z-[100]"
                style={{ scaleX }}
            />

            <div className="container mx-auto px-4">
                <div className="glass-card p-10 md:p-16 rounded-[40px] relative overflow-hidden border border-white/5">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 opacity-50" />

                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                        <div className="text-center md:text-left">
                            <h2 className="text-3xl font-black mb-3 tracking-tighter">K. Sai Kumar</h2>
                            <p className="text-slate-400 text-sm max-w-sm font-light leading-relaxed">
                                Aspiring software developer building clean, user-centric experiences with modern technologies and a passion for engineering excellence.
                            </p>
                        </div>

                        <div className="flex items-center gap-5">
                            <a href="#" className="p-4 glass rounded-full hover:text-primary-light transition-all hover:scale-110 border border-white/5">
                                <Github size={22} />
                            </a>
                            <a href="#" className="p-4 glass rounded-full hover:text-secondary-light transition-all hover:scale-110 border border-white/5">
                                <Linkedin size={22} />
                            </a>
                            <a href="#" className="p-4 glass rounded-full hover:text-white transition-all hover:scale-110 border border-white/5">
                                <Mail size={22} />
                            </a>
                        </div>
                    </div>

                    <div className="relative z-10 mt-16 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500 font-medium uppercase tracking-widest">
                        <p>© {new Date().getFullYear()} Curated by K. Sai Kumar</p>
                        <p className="flex items-center gap-1">
                            Built with <Heart size={14} className="text-secondary fill-secondary" /> using{" "}
                            <span className="text-white font-black">Next.js & Framer</span>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
