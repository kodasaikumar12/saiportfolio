"use client";

import { motion } from "framer-motion";
import { Award, Star, Zap, Trophy } from "lucide-react";

const achievements = [
    {
        title: "Project Milestone",
        description: "Successfully implemented Smart Waste Classification with computer vision.",
        icon: <Zap className="text-secondary" />,
        color: "from-secondary/20 to-primary/10"
    },
    {
        title: "Academic Top Tier",
        description: "Maintained a strong 7.95 CGPA through consistent technical excellence.",
        icon: <Trophy className="text-primary" />,
        color: "from-primary/20 to-accent/10"
    },
    {
        title: "Career Pivot",
        description: "Seamlessly transitioned from B.Sc to MCA with a focus on core software engineering.",
        icon: <Award className="text-accent" />,
        color: "from-accent/20 to-secondary/10"
    }
];

export default function Achievements() {
    return (
        <section id="achievements" className="py-24 relative">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold mb-4"
                    >
                        Major <span className="text-primary-light">Milestones</span>
                    </motion.h2>
                    <p className="text-slate-400 font-light">Significant achievements in my academic and professional journey.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {achievements.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                delay: idx * 0.1,
                                type: "spring",
                                stiffness: 50
                            }}
                            className="group relative"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-[40px] blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-700`} />

                            <div className="glass-card p-10 rounded-[40px] relative z-10 h-full flex flex-col items-center text-center overflow-hidden border border-white/5 group-hover:border-primary/30">
                                <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.08] transition-all duration-700">
                                    <Trophy size={100} />
                                </div>

                                <div className="mb-8 p-5 glass rounded-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 border border-white/10">
                                    {item.icon}
                                </div>

                                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed font-light">
                                    {item.description}
                                </p>

                                <div className="mt-8 w-16 h-[2px] bg-gradient-to-r from-primary to-secondary rounded-full opacity-20 group-hover:opacity-100 transition-all duration-700 group-hover:w-24" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
