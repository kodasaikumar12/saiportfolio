"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

export default function Contact() {
    const formRef = useRef<HTMLFormElement>(null);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await emailjs.sendForm(
                "service_59nxws9",
                "template_jalst75",
                formRef.current!,
                "CvlWsYebmQw4ooNDY"
            );

            setStatus("success");
            formRef.current?.reset();

            setTimeout(() => setStatus("idle"), 5000);
        } catch (error) {
            console.error(error);
            setStatus("error");
            setTimeout(() => setStatus("idle"), 5000);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto glass-card p-10 md:p-20 rounded-[40px] relative border border-white/5">
                    <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/10 rounded-full blur-[120px] -z-10" />
                    <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-secondary/10 rounded-full blur-[120px] -z-10" />

                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">
                            Let&apos;s <span className="text-gradient">Connect</span>
                        </h2>
                        <p className="text-slate-400 font-light text-lg">Have a project in mind? Reach out and let&apos;s build something amazing together.</p>
                    </div>

                    <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-4">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    placeholder="e.g. John Doe"
                                    className="w-full px-6 py-4 bg-white/[0.03] border border-white/10 rounded-3xl focus:border-primary/50 focus:bg-white/[0.05] outline-none transition-all text-slate-200 placeholder:text-slate-700 font-light"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-4">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    placeholder="e.g. john@example.com"
                                    className="w-full px-6 py-4 bg-white/[0.03] border border-white/10 rounded-3xl focus:border-primary/50 focus:bg-white/[0.05] outline-none transition-all text-slate-200 placeholder:text-slate-700 font-light"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-4">Subject</label>
                            <input
                                type="text"
                                name="title"
                                required
                                placeholder="What's this about?"
                                className="w-full px-6 py-4 bg-white/[0.03] border border-white/10 rounded-3xl focus:border-primary/50 focus:bg-white/[0.05] outline-none transition-all text-slate-200 placeholder:text-slate-700 font-light"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-4">Your Message</label>
                            <textarea
                                name="message"
                                required
                                rows={5}
                                placeholder="Tell me more about your project..."
                                className="w-full px-6 py-4 bg-white/[0.03] border border-white/10 rounded-3xl focus:border-primary/50 focus:bg-white/[0.05] outline-none transition-all resize-none text-slate-200 placeholder:text-slate-700 font-light"
                            />
                        </div>

                        <input type="hidden" name="time" value={new Date().toLocaleString()} />

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full relative group px-10 py-5 bg-gradient-to-r from-primary to-secondary text-white font-black rounded-3xl overflow-hidden hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 shadow-xl shadow-primary/20"
                        >
                            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                            <span className="relative z-10 flex items-center justify-center gap-3 tracking-widest uppercase text-sm">
                                {loading ? (
                                    <Loader2 className="animate-spin" />
                                ) : (
                                    <>Send Message <Send size={20} /></>
                                )}
                            </span>
                        </button>

                        <AnimatePresence>
                            {status === "success" && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="flex items-center justify-center gap-3 text-green-400 py-4 glass rounded-3xl border border-green-500/20 bg-green-500/5"
                                >
                                    <CheckCircle size={20} />
                                    <span className="text-sm font-medium">Inquiry sent! I&apos;ll be in touch shortly.</span>
                                </motion.div>
                            )}
                            {status === "error" && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="flex items-center justify-center gap-3 text-red-400 py-4 glass rounded-3xl border border-red-500/20 bg-red-500/5"
                                >
                                    <AlertCircle size={20} />
                                    <span className="text-sm font-medium">Transmission error. Please try again.</span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </form>
                </div>
            </div>
        </section>
    );
}
