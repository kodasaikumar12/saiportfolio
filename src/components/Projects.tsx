"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import React from "react";

const projects = [
    {
        title: "Smart Waste Classification",
        description:
            "Developed a CNN model for waste classification. Applied data preprocessing and augmentation techniques using TensorFlow/Keras and implemented a real-time prediction system.",
        image:
            "https://images.unsplash.com/photo-1532187875605-7fe3588a1652?auto=format&fit=crop&q=80&w=1000",
        tags: ["Deep Learning", "CNN", "TensorFlow", "Computer Vision"],
        link: "#",
        github: "https://github.com/saikumarkoda13-ai/smart-waste-classification"
    },
    {
        title: "Parcel Damage Classification using Computer Vision & Deep Learning",
        description:
            "Built a CNN-based damage detection system using ResNet. Applied image preprocessing techniques and evaluated the model using accuracy and precision metrics.",
        image:
            "https://images.unsplash.com/photo-1581093588401-22c2b6d7f5c1?auto=format&fit=crop&q=80&w=1000",
        tags: ["Deep Learning", "CNN", "ResNet", "Computer Vision"],
        link: "#",
        github: "https://github.com/saikumarkoda13-ai/damage"
    }
];

function ProjectCard({ project }: { project: typeof projects[0] }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative h-[450px] w-full rounded-3xl glass-card cursor-pointer group overflow-hidden"
        >
            <div className="absolute inset-0 overflow-hidden">
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-all duration-700 scale-110 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
            </div>

            <div className="relative z-10 p-8 flex flex-col justify-end h-full">
                <motion.div
                    style={{ transform: "translateZ(50px)" }}
                    className="space-y-4"
                >
                    <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, i) => (
                            <span
                                key={i}
                                className="text-[10px] uppercase tracking-wider font-bold text-primary-light px-3 py-1 glass rounded-full"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    <h3 className="text-2xl font-bold text-white group-hover:text-primary-light transition-colors">
                        {project.title}
                    </h3>

                    <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 font-light">
                        {project.description}
                    </p>

                    <div className="flex gap-4 pt-2">
                        <a
                            href={project.github}
                            target="_blank"
                            className="p-3 glass rounded-full hover:bg-white hover:text-black transition-all border border-white/5"
                        >
                            <Github size={20} />
                        </a>
                        <a
                            href={project.link}
                            target="_blank"
                            className="p-3 glass rounded-full hover:bg-primary hover:text-white transition-all border border-white/5"
                        >
                            <ExternalLink size={20} />
                        </a>
                    </div>
                </motion.div>
            </div>

            <div className="absolute inset-0 border border-white/5 group-hover:border-primary/30 rounded-3xl transition-all duration-500" />
        </motion.div>
    );
}

export default function Projects() {
    return (
        <section id="projects" className="py-24 relative">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold mb-4"
                    >
                        Selected <span className="text-primary-light">Works</span>
                    </motion.h2>
                    <p className="text-slate-400 font-light">
                        A showcase of my recent coding projects and experiments.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                        >
                            <ProjectCard project={project} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
