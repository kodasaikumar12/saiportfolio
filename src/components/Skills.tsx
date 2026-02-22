"use client";

import { motion } from "framer-motion";
import {
    Code2,
    Database,
    Wrench,
    Globe,
    Terminal,
    Layout
} from "lucide-react";

const skillCategories = [
    {
        title: "Programming",
        icon: <Code2 className="text-primary" />,
        skills: ["C", "HTML", "CSS", "JavaScript"]
    },
    {
        title: "Databases",
        icon: <Database className="text-secondary" />,
        skills: ["SQL", "MongoDB"]
    },
    {
        title: "Tools & Frameworks",
        icon: <Terminal className="text-accent" />,
        skills: ["Git", "GitHub", "Vite", "Next.js"]
    }
];

export default function Skills() {
    return (
        <section id="skills" className="py-24 relative">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold mb-4"
                    >
                        Technical <span className="text-secondary">Arsenal</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-slate-400 font-light"
                    >
                        The tools and technologies I use to build robust software solutions.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass-card p-8 rounded-3xl relative group overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-3 glass rounded-2xl group-hover:scale-110 transition-transform duration-300 border border-white/5">
                                    {category.icon}
                                </div>
                                <h3 className="text-xl font-bold">{category.title}</h3>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {category.skills.map((skill, sIdx) => (
                                    <motion.div
                                        key={sIdx}
                                        whileHover={{ scale: 1.05, y: -2 }}
                                        className="px-4 py-2 glass border border-white/5 rounded-full text-xs font-semibold text-slate-300 hover:border-primary/50 hover:text-white transition-all cursor-default"
                                    >
                                        {skill}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
