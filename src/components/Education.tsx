"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";

const education = [
    {
        degree: "Master of Computer Applications (MCA)",
        institution: "Swarnandhra College of Engineering and Technology",
        period: "2024 – 2026",
        status: "7.95 CGPA",
        description: "Specializing in advanced software architecture, database management, and cloud computing."
    },
    {
        degree: "Bachelor of Science (B.Sc)",
        institution: "Atchuta Degree College",
        period: "2021 – 2024",
        status: "7.42 CGPA",
        description: "Focus on mathematical foundations and core computer science principles."
    }
];

export default function Education() {
    return (
        <section id="education" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold mb-4"
                    >
                        Academic <span className="text-primary-light">Journey</span>
                    </motion.h2>
                    <p className="text-slate-400 font-light">My academic foundations and timeline.</p>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-primary via-secondary to-transparent opacity-20 hidden md:block" />

                    <div className="space-y-16">
                        {education.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className={`relative flex items-center justify-between w-full ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                    } flex-col gap-8`}
                            >
                                {/* Timeline Dot */}
                                <div className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary shadow-[0_0_15px_rgba(139,92,246,0.5)] z-10 hidden md:block" />

                                <div className="w-full md:w-[45%]">
                                    <div className="glass-card p-10 rounded-[40px] border border-white/5 hover:border-primary/30 transition-all group relative">
                                        <div className="flex items-center justify-between mb-6">
                                            <div className="p-3 glass rounded-2xl text-primary border border-white/5">
                                                <GraduationCap size={24} />
                                            </div>
                                            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
                                                <Calendar size={14} className="text-primary-light" />
                                                <span>{item.period}</span>
                                            </div>
                                        </div>

                                        <h3 className="text-2xl font-bold mb-2 group-hover:text-primary-light transition-colors">
                                            {item.degree}
                                        </h3>
                                        <p className="text-secondary font-semibold text-sm mb-4">
                                            {item.institution}
                                        </p>
                                        <p className="text-slate-400 text-sm leading-relaxed mb-8 font-light">
                                            {item.description}
                                        </p>

                                        <div className="inline-flex items-center gap-3 px-5 py-2 glass rounded-full border border-white/10 group-hover:border-primary/20 transition-colors">
                                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">Performance</span>
                                            <span className="text-sm font-bold text-white tracking-widest">
                                                {item.status}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="hidden md:block w-[45%]" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
