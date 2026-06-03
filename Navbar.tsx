import React from "react";
import { motion } from "motion/react";
import { Coffee, Wifi, Laptop, Palette, ArrowRight, Sparkles } from "lucide-react";

interface HeroProps {
  onViewMenu: () => void;
  onOpenReservation: () => void;
}

export default function Hero({ onViewMenu, onOpenReservation }: HeroProps) {
  // Benefit cards structure
  const benefits = [
    {
      id: "b1",
      icon: <Wifi className="w-5 h-5 text-caramel-light" />,
      title: "Free Wi-Fi",
      desc: "Gigabit enterprise mesh network",
      delay: 0.1,
    },
    {
      id: "b2",
      icon: <Laptop className="w-5 h-5 text-caramel-light" />,
      title: "Content Studio",
      desc: "Designed for video & photo makers",
      delay: 0.25,
    },
    {
      id: "b3",
      icon: <Coffee className="w-5 h-5 text-caramel-light" />,
      title: "Specialty Coffee",
      desc: "Direct-sourced Arabica roasts",
      delay: 0.4,
    },
    {
      id: "b4",
      icon: <Palette className="w-5 h-5 text-caramel-light" />,
      title: "Cozy Workspace",
      desc: "Ergonomic & quiet focused areas",
      delay: 0.55,
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-espresso"
    >
      {/* Background Cinematic Visual with dark cozy grading & lighting overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=1920"
          alt="Sip & Click Cinematic Background"
          className="w-full h-full object-cover object-center scale-103 opacity-30 select-none pointer-events-none animate-slow-pan"
          referrerPolicy="no-referrer"
        />
        {/* Soft radial warmth gradients to construct cozy ambient studio lighting */}
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/80 to-espresso/50" />
        <div className="absolute top-[20%] left-[30%] w-[35rem] h-[35rem] bg-caramel/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-pulse" />
        <div className="absolute bottom-[10%] right-[10%] w-[40rem] h-[40rem] bg-forest/20 rounded-full blur-[140px] mix-blend-screen pointer-events-none" />
      </div>

      {/* Hero Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left column: Branding, Headlines, CTA */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Tagline / Sub-badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-cream-light/5 border border-white/10 backdrop-blur-md mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-caramel-light animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream-medium">
              Coffee Shop + Creative Hub
            </span>
          </motion.div>

          {/* Core Premium Headline: “Crafting Ideas, One Cup at a Time.” */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-6"
          >
            Crafting Ideas, <br />
            <span className="bg-gradient-to-r from-caramel-light via-caramel to-caramel-light bg-clip-text text-transparent">
              One Cup
            </span>{" "}
            at a Time.
          </motion.h1>

          {/* Supportive Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="text-base sm:text-lg text-cream-dark/80 max-w-xl font-sans leading-relaxed mb-10"
          >
            Sip artisan coffee while you create, work, collaborate, and capture moments.
            Your premium productivity sanctuary in Quezon City.
          </motion.p>

          {/* Action CTAs: View Menu | Reserve for Events */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={onViewMenu}
              className="group flex items-center justify-center gap-3 bg-gradient-to-r from-caramel to-caramel-light text-espresso font-display font-bold text-xs tracking-wider uppercase px-8 py-4 rounded-full shadow-xl hover:shadow-caramel/20 select-none transition-all duration-300 relative overflow-hidden text-center border border-white/10 active:scale-97"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
              Make an Order
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={onOpenReservation}
              className="flex items-center justify-center gap-2 border border-white/15 bg-white/5 hover:bg-white/10 text-white font-display font-medium text-xs tracking-widest uppercase px-8 py-4 rounded-full backdrop-blur-sm select-none transition-all duration-300 active:scale-97 text-center hover:border-caramel-light/40"
            >
              Reserve for Events
            </button>
          </motion.div>
        </div>

        {/* Right column: Interactive Premium Cup & Floating Cards */}
        <div className="lg:col-span-5 relative flex items-center justify-center min-h-[400px]">
          
          {/* Glow backdrop behind the cup */}
          <div className="absolute w-[24rem] h-[24rem] rounded-full bg-caramel/8 opacity-25 filter blur-[60px] pointer-events-none animate-pulse" />

          {/* Beautiful Main Cup Illustration Stack */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative z-10 w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center rounded-full bg-espresso-medium/45 backdrop-blur-md border border-white/10 shadow-2xl animate-card-glow cursor-pointer group"
          >
            {/* Soft Steam Animation elements rising from top-center */}
            <div className="absolute top-[34%] left-[45%] flex gap-1 z-20 pointer-events-none">
              <span className="w-1.5 h-6 rounded-full bg-cream-medium/20 animate-steam-1" />
              <span className="w-1.5 h-8 rounded-full bg-cream-medium/25 animate-steam-2" />
              <span className="w-1.5 h-5 rounded-full bg-cream-medium/15 animate-steam-3" />
            </div>

            {/* Vector Ceramic Coffee Mug / Latte Art View (Look Down) */}
            <svg
              viewBox="0 0 160 160"
              className="w-48 h-48 sm:w-56 sm:h-56 transform group-hover:rotate-12 transition-transform duration-1000"
            >
              {/* Coffee Shimmer shadow */}
              <circle cx="80" cy="80" r="72" fill="#130804" opacity="0.4" />
              
              {/* Cup Outer Ceramic Rim (Matte Charcoal Black) */}
              <circle cx="80" cy="80" r="66" fill="#1f140e" stroke="#c08a58" strokeWidth="2.5" />
              <circle cx="80" cy="80" r="60" fill="#2c1810" />

              {/* Liquid Espresso Surface */}
              <circle cx="80" cy="80" r="54" fill="#1d0d07" />

              {/* Crema Swirls */}
              <path
                d="M 50 60 C 65 50, 95 50, 110 60 C 115 62, 105 70, 95 68 C 85 66, 75 74, 60 72 Z"
                fill="#b77a44"
                opacity="0.65"
              />
              <path
                d="M 65 75 C 75 70, 85 70, 95 75 C 90 85, 70 85, 65 75 Z"
                fill="#dca370"
                opacity="0.75"
              />

              {/* Heart Shape Latte Art Core (Vector) */}
              <path
                d="M 80 82 
                   C 80 82, 72 72, 68 76 
                   C 64 80, 72 88, 80 94 
                   C 88 88, 96 80, 92 76 
                   C 88 72, 80 82, 80 82 Z"
                fill="#fcfaf7"
                opacity="0.9"
                className="group-hover:scale-105 origin-center transition-transform duration-500"
              />

              {/* Condensation highlights */}
              <ellipse cx="44" cy="44" rx="8" ry="3" fill="#ffffff" opacity="0.12" transform="rotate(-30 44 44)" />
            </svg>

            {/* Micro details: "Sip & Click" embossed along the mug bottom inside */}
            <span className="absolute bottom-5 font-mono text-[9px] text-cream-dark/30 tracking-widest uppercase select-none pointer-events-none">
              Artisan Bean #143
            </span>
          </motion.div>

          {/* Floating Benefit Glassmorphic Cards (Grid or Positions) */}
          {benefits.map((benefit, idx) => {
            const positions = [
              "top-[-5%] left-[-5%] sm:left-[-15%]", // b1
              "top-[20%] right-[-5%] sm:right-[-12%]", // b2
              "bottom-[12%] left-[-8%] sm:left-[-15%]", // b3
              "bottom-[-8%] right-[0%]", // b4
            ];

            return (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, scale: 0.8, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.45 + benefit.delay,
                  type: "spring",
                  stiffness: 100,
                }}
                whileHover={{
                  scale: 1.05,
                  y: -4,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  borderColor: "rgba(183,122,68,0.4)",
                }}
                className={`absolute ${positions[idx]} z-20 flex items-center gap-3 px-4 py-3 rounded-2xl glass-panel w-48 sm:w-56 cursor-default border border-white/5 select-none transition-all duration-300`}
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shadow-inner">
                  {benefit.icon}
                </div>
                <div className="text-left font-sans">
                  <h4 className="text-xs font-bold text-cream-light leading-none">
                    {benefit.title}
                  </h4>
                  <p className="text-[10px] text-cream-dark/60 mt-1 leading-normal">
                    {benefit.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Decorative slant cut dividing to the next section elegantly */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[40px] text-[#FAF8F5] fill-current"
        >
          <path d="M1200 120L0 120 1200 0z" />
        </svg>
      </div>
    </section>
  );
}
