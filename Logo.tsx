import React from "react";
import Logo from "./Logo";
import { Instagram, Facebook, ArrowUp, Compass } from "lucide-react";

export default function Footer() {
  const scrollBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const currentYear = new Date().getFullYear();
  const footerLinks = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Menu", id: "menu" },
    { label: "Gallery", id: "gallery" },
    { label: "Events", id: "events" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <footer className="relative bg-[#0d0402] text-cream-dark border-t border-white/5 py-12 md:py-16 select-none overflow-hidden text-left">
      <div className="absolute top-[80%] right-[10%] w-80 h-80 bg-caramel/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core footer layout details */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-start pb-10 border-b border-white/5">
          
          {/* Column 1: Logo, bio, and simple contact tag */}
          <div className="md:col-span-5 flex flex-col items-start text-left max-w-sm">
            <Logo scale={0.9} />
            <p className="text-xs text-cream-dark/60 mt-5 leading-relaxed font-light">
              A physical sanctuary where artisan roasted, micro-lot Arabica pulls meet ergonomic, technical creative studio spaces. Custom curated for writers, developers, and photographers.
            </p>
            
            {/* Quick social anchor icons */}
            <div className="flex gap-3.5 mt-6">
              <a
                href="https://instagram.com/sip.n.click"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-caramel hover:text-espresso text-cream-dark flex items-center justify-center border border-white/10 hover:border-caramel-light transition-all duration-300 shadow-sm"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://facebook.com/sip.n.click"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-caramel hover:text-espresso text-cream-dark flex items-center justify-center border border-white/10 hover:border-caramel-light transition-all duration-300 shadow-sm"
              >
                <Facebook className="w-3.5 h-3.5 fill-current" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick navigation index */}
          <div className="md:col-span-3 flex flex-col items-start">
            <h4 className="font-mono text-[9px] uppercase tracking-widest text-[#faf6f0] font-semibold mb-5">
              Explore Curation
            </h4>
            <div className="flex flex-col gap-2.5">
              {footerLinks.map((item) => {
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      const element = document.getElementById(item.id);
                      if (element) {
                        const offset = 80;
                        const bodyRect = document.body.getBoundingClientRect().top;
                        const elementRect = element.getBoundingClientRect().top;
                        const elementPosition = elementRect - bodyRect;
                        window.scrollTo({
                          top: elementPosition - offset,
                          behavior: "smooth",
                        });
                      }
                    }}
                    className="text-xs text-cream-dark/65 hover:text-caramel-light hover:underline underline-offset-4 cursor-pointer text-left focus:outline-none"
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Column 3: Legal & Quick address parameters */}
          <div className="md:col-span-4 flex flex-col items-start gap-5">
            <div>
              <h4 className="font-mono text-[9px] uppercase tracking-widest text-[#faf6f0] font-semibold mb-2">
                Visit our Space
              </h4>
              <p className="text-xs text-cream-dark/60 leading-relaxed font-light">
                #194 Don Fabian, Commonwealth, <br />
                Quezon City, Philippines
              </p>
            </div>

            <div>
              <h4 className="font-mono text-[9px] uppercase tracking-widest text-[#faf6f0] font-semibold mb-1">
                Operational Status
              </h4>
              <p className="text-xs text-[#b77a44] font-medium flex items-center gap-1.5 uppercase tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Open Daily · 9AM — 10PM
              </p>
            </div>
          </div>

        </div>

        {/* Outer bottom copyright details with scroll top */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-center sm:text-left gap-4">
          <p className="text-[10px] text-cream-dark/45 font-mono uppercase tracking-widest">
            © {currentYear} Sip & Click: A Studio Café. All elements reserved. Custom digital experience.
          </p>

          <button
            onClick={scrollBackToTop}
            className="flex items-center gap-2 group text-xs text-cream-dark/50 hover:text-white transition-colors uppercase font-mono tracking-widest cursor-pointer"
          >
            Back to top
            <span className="p-1.5 rounded-full border border-white/10 group-hover:border-caramel group-hover:bg-caramel/10 transition-colors">
              <ArrowUp className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>

      </div>
    </footer>
  );
}
