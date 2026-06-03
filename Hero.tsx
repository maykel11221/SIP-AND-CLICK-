import React from "react";
import { motion } from "motion/react";
import { MapPin, Clock, Phone, Mail, Instagram, Compass, ExternalLink, Navigation } from "lucide-react";

export default function Contact() {
  const directionsLink = "https://www.openstreetmap.org/search?query=%23194%20Don%20Fabian%2C%20Commonwealth%2C%20Quezon%20City";
  const contactInfo = [
    {
      icon: <MapPin className="w-5 h-5 text-caramel" />,
      title: "Our Studio Location",
      desc1: "#194 Don Fabian, Commonwealth, Quezon City",
      desc2: "2nd Floor, Marlou Reyes Salon, QC, 1111",
      link: directionsLink
    },
    {
      icon: <Clock className="w-5 h-5 text-caramel" />,
      title: "Business Hours",
      desc1: "Open Daily",
      desc2: "9:00 AM — 10:00 PM"
    },
    {
      icon: <Phone className="w-5 h-5 text-caramel" />,
      title: "Contact Number",
      desc1: "0969 274 0812",
      desc2: "Call for Event Rentals Inquiry",
      link: "tel:09692740812"
    },
    {
      icon: <Mail className="w-5 h-5 text-caramel" />,
      title: "Email Address",
      desc1: "studiocafe143@gmail.com",
      desc2: "Event proposals & feedback",
      link: "mailto:studiocafe143@gmail.com"
    }
  ];

  return (
    <section 
      id="contact" 
      className="relative py-24 bg-espresso text-cream-light overflow-hidden"
    >
      {/* Background visual spotlight elements */}
      <div className="absolute top-[20%] left-[-10%] w-[35rem] h-[35rem] bg-caramel/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative slant top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[35px] text-cream-light fill-current"
        >
          <path d="M1200 120L0 0V120H1200Z" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        
        {/* Core Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <span className="font-mono text-[9px] tracking-[0.25em] text-caramel-light uppercase bg-white/5 border border-white/10 px-4 py-1.5 rounded-full inline-block mb-3.5">
            Visit & Connect
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#faf6f0] tracking-tight leading-none">
            Where to Find Us
          </h2>
        </div>

        {/* Structural Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Panel: Contact Cards & Brand Slogan */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left">
            <div>
              {/* Soft Brand Closer Slogan detailed in specifications */}
              <div className="p-7 rounded-3xl bg-gradient-to-br from-caramel/15 via-white/5 to-white/5 glass border border-caramel/20 mb-8 max-w-lg card-shadow">
                <Compass className="w-6 h-6 text-caramel-light mb-3.5 animate-spin" style={{ animationDuration: '40s' }} />
                <h3 className="font-serif italic text-base sm:text-lg text-white mb-2 leading-snug">
                  “Visit us and experience coffee in a creative studio atmosphere.”
                </h3>
                <p className="text-[11px] text-cream-dark/65 font-sans font-light leading-relaxed">
                  We invite you to our physical workspace, where natural light, cozy wood acoustics, and high-performance networks unify your work.
                </p>
              </div>

              {/* Grid of contact coordinates */}
              <div className="space-y-4 max-w-lg">
                {contactInfo.map((info, idx) => {
                  const CardContent = (
                    <div className="flex gap-4 p-5 rounded-2xl bg-white/5 glass border border-white/10 hover:border-caramel/25 transition-all duration-300 card-shadow">
                      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-caramel-light shadow-inner">
                        {info.icon}
                      </div>
                      <div className="text-left select-text">
                        <h4 className="font-display text-xs font-bold text-white uppercase tracking-wider">
                          {info.title}
                        </h4>
                        <p className="text-xs text-cream-medium/85 mt-2 font-medium leading-relaxed">
                          {info.desc1}
                        </p>
                        {info.desc2 && (
                          <p className="text-[11px] text-cream-dark/60 mt-0.5 leading-normal">
                            {info.desc2}
                          </p>
                        )}
                      </div>
                    </div>
                  );

                  const opensNewTab = info.link?.startsWith("http");

                  return info.link ? (
                    <motion.a
                      key={idx}
                      href={info.link}
                      target={opensNewTab ? "_blank" : undefined}
                      rel={opensNewTab ? "noreferrer" : undefined}
                      className="block transform active:scale-99 hover:scale-[1.005] cursor-pointer"
                    >
                      {CardContent}
                    </motion.a>
                  ) : (
                    <div key={idx} className="block">
                      {CardContent}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Micro Instagram tag footer detail */}
            <div className="mt-8 pt-6 border-t border-white/5 max-w-lg">
              <div className="flex items-center gap-3">
                <Instagram className="w-5 h-5 text-rose-400" />
                <div>
                  <a
                    href="https://instagram.com/sip.n.click"
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs font-bold text-white hover:text-caramel-light transition-colors flex items-center gap-1.5"
                  >
                    @sip.n.click
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <p className="text-[10px] text-cream-dark/50 font-mono uppercase tracking-wider mt-0.5">
                    Live snapshots daily
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: clean location guide */}
          <div className="lg:col-span-7 relative min-h-[420px] lg:min-h-full rounded-3xl overflow-hidden shadow-2xl border border-white/10 p-6 sm:p-8 bg-[#1c0f0a]/70">
            <div className="absolute inset-0 opacity-25 bg-[linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:36px_36px]" />
            <div className="absolute top-[-20%] right-[-10%] w-80 h-80 bg-caramel/15 rounded-full blur-[110px] pointer-events-none" />

            <div className="relative z-10 h-full flex flex-col justify-between gap-10">
              <div>
                <span className="inline-flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 font-mono text-[9px] tracking-widest text-white uppercase font-bold shadow-md">
                  <MapPin className="w-3.5 h-3.5 text-caramel-light" />
                  Quezon City Location
                </span>

                <div className="mt-10 max-w-xl">
                  <div className="w-16 h-16 rounded-2xl bg-caramel/15 border border-caramel/30 flex items-center justify-center text-caramel-light mb-6">
                    <Navigation className="w-7 h-7" />
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-4">
                    #194 Don Fabian, Commonwealth
                  </h3>
                  <p className="text-sm text-cream-dark/80 leading-relaxed font-light">
                    Find Sip & Click on the 2nd floor of Marlou Reyes Salon in Quezon City. Walk-ins are welcome for coffee and workspace dining; private bookings are handled through inquiry.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                  <p className="font-mono text-[9px] uppercase tracking-widest text-cream-dark/50 mb-2">Hours</p>
                  <p className="text-sm font-display font-bold text-white">9:00 AM - 10:00 PM</p>
                  <p className="text-[11px] text-cream-dark/60 mt-1">Open daily</p>
                </div>
                <a
                  href={directionsLink}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl bg-caramel text-espresso p-4 flex flex-col justify-between hover:bg-caramel-light transition-colors"
                >
                  <span className="font-mono text-[9px] uppercase tracking-widest opacity-70">Directions</span>
                  <span className="text-sm font-display font-bold inline-flex items-center gap-2 mt-5">
                    Open Map <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </a>
                <a
                  href="tel:09692740812"
                  className="rounded-2xl bg-white/5 border border-white/10 p-4 flex flex-col justify-between hover:border-caramel/35 hover:bg-white/10 transition-colors"
                >
                  <span className="font-mono text-[9px] uppercase tracking-widest text-cream-dark/50">Phone</span>
                  <span className="text-sm font-display font-bold text-white inline-flex items-center gap-2 mt-5">
                    0969 274 0812 <Phone className="w-3.5 h-3.5 text-caramel-light" />
                  </span>
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
