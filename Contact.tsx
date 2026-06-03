import React from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export default function About() {

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-cream-light text-espresso overflow-hidden"
    >
      {/* Soft overlay patterns simulating elegant watercolor paper texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#2c1810_1px,transparent_1px)] [background-size:16px_16px] opacity-3" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Title Section */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-caramel/10 border border-caramel/20 text-caramel font-mono text-[9px] uppercase tracking-wider mb-4"
          >
            <Sparkles className="w-3 h-3 text-caramel animate-pulse" />
            Our Heritage
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#110603] tracking-tight leading-tight"
          >
            Where Coffee Craft Meets <br />
            <span className="font-serif italic text-caramel font-normal">
              Creative Visionaries
            </span>
          </motion.h2>
        </div>

        {/* Brand Story block Centered */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          
          {/* Story */}
          <div className="flex flex-col items-center">
            <motion.h3
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-display text-2xl font-bold tracking-tight text-[#2c1810] mb-6"
            >
              The Story of Sip & Click
            </motion.h3>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="space-y-6 font-sans text-sm sm:text-base text-gray-700 leading-relaxed font-light text-center"
            >
              <p>
                Founded in Commonwealth, Quezon City, <strong className="font-medium text-espresso">Sip & Click</strong> was born from a simple realization: the best ideas happen when you slow down and nourish your focus. We wanted to build more than a standard coffee shop; we wanted a professional, cinematic space where students, developers, and photographers could interact.
              </p>
              <p>
                Whether you are pulling a perfect Spanish Latte, sketching raw visual storyboards, keying a complex software file, or recording fresh online content, our space bends dynamically around your workflow. 
              </p>
              <p className="font-serif italic text-caramel text-lg md:text-xl border-y border-caramel/10 py-6 my-8 max-w-2xl mx-auto">
                “We pour passion into your cup so you can pour genius into your canvas.”
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
