"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SmoothScrolling from "@/components/SmoothScrolling";
import CustomCursor from "@/components/CustomCursor";
import BackgroundEffects from "@/components/BackgroundEffects";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const sections = [
  { id: "home", component: <Hero /> },
  { id: "about", component: <About /> },
  { id: "skills", component: <Skills /> },
  { id: "projects", component: <Projects /> },
  { id: "education", component: <Education /> },
  { id: "achievements", component: <Achievements /> },
  { id: "contact", component: <Contact /> },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");

  // Handle section changes from Navbar or scrolling
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.5,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <SmoothScrolling>
      <main className="relative z-10 w-full min-h-screen bg-background">
        <CustomCursor />
        <BackgroundEffects />
        <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

        <div className="container mx-auto px-4 md:px-0">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="min-h-screen flex items-center justify-center py-20"
            >
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="w-full"
              >
                {section.component}
              </motion.div>
            </section>
          ))}
        </div>

        <Footer />
      </main>
    </SmoothScrolling>
  );
}
