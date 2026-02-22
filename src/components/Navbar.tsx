"use client";

import { motion } from "framer-motion";
import { Home, User, Code, Folder, GraduationCap, Mail, Trophy } from "lucide-react";

const navItems = [
    { icon: <Home size={20} />, label: "Home", href: "home" },
    { icon: <User size={20} />, label: "About", href: "about" },
    { icon: <Code size={20} />, label: "Skills", href: "skills" },
    { icon: <Folder size={20} />, label: "Projects", href: "projects" },
    { icon: <GraduationCap size={20} />, label: "Education", href: "education" },
    { icon: <Trophy size={20} />, label: "Achievements", href: "achievements" },
    { icon: <Mail size={20} />, label: "Contact", href: "contact" },
];

interface NavbarProps {
    activeSection: string;
    setActiveSection: (section: string) => void;
}

export default function Navbar({ activeSection, setActiveSection }: NavbarProps) {
    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
            setActiveSection(id);
        }
    };

    return (
        <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[90]">
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="glass p-2 rounded-full border border-white/10 flex items-center gap-1 shadow-2xl backdrop-blur-xl"
            >
                {navItems.map((item) => (
                    <button
                        key={item.href}
                        onClick={() => scrollToSection(item.href)}
                        className={`relative p-3 rounded-full transition-all duration-300 group ${activeSection === item.href ? "text-white" : "text-gray-400 hover:text-gray-200"
                            }`}
                    >
                        {activeSection === item.href && (
                            <motion.div
                                layoutId="nav-active"
                                className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full -z-10 shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                            />
                        )}
                        {item.icon}

                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 px-3 py-1 glass rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10">
                            {item.label}
                        </div>
                    </button>
                ))}
            </motion.div>
        </nav>
    );
}
