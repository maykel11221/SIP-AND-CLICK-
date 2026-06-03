import React from "react";
import { Sparkles } from "lucide-react";

export default function BondWithUs() {
  return (
    <section 
      className="relative py-20 sm:py-28 bg-espresso text-cream-light overflow-hidden"
    >
      {/* Dynamic blurred spotlight backdrops */}
      <div className="absolute top-[30%] left-[-10%] w-[40rem] h-[40rem] bg-caramel/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        <span className="font-mono text-[10px] tracking-[0.25em] text-caramel-light uppercase bg-white/5 border border-white/10 px-4 py-1.5 rounded-full inline-block mb-6">
          Live Stream
        </span>
        
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-none mb-6">
          Watch Live <br />
          <span className="bg-gradient-to-r from-caramel-light via-caramel to-caramel-light bg-clip-text text-transparent">
            at Sip & Click
          </span>
        </h2>

        <p className="text-sm sm:text-base text-cream-dark/85 font-light leading-relaxed mb-8 max-w-2xl">
          Catch live performances, creative sessions, acoustic nights, and café moments streamed directly from our studio café. Follow our social media pages and stay connected with the creative energy happening inside Sip & Click.
        </p>

        {/* Subtle Coffee Theme Caption detailed in instructions */}
        <div className="flex items-start justify-center gap-3 bg-white/5 glass border border-caramel/20 p-4.5 rounded-2xl mb-8 w-full max-w-lg card-shadow text-left">
          <Sparkles className="w-4 h-4 text-caramel-light flex-shrink-0 mt-0.5 animate-pulse" />
          <p className="font-serif italic text-cream-medium text-xs sm:text-sm leading-relaxed">
            “Experience the vibe live — coffee, creativity, and performances in one space.”
          </p>
        </div>

        <p className="text-xs sm:text-sm text-cream-dark/70 font-medium">
          Follow us on{" "}
          <a
            href="https://www.facebook.com/profile.php?id=61569472237538"
            target="_blank"
            rel="noopener noreferrer"
            className="text-caramel-light hover:text-caramel underline transition-colors"
          >
            Facebook
          </a>{" "}
          for live updates and upcoming events.
        </p>

      </div>
    </section>
  );
}

