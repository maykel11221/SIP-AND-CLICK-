import React from "react";
import { motion } from "motion/react";
import { Calendar, ShieldAlert, Sparkles, Camera, Users, Award, ShieldCheck } from "lucide-react";

interface EventsProps {
  onOpenReservation: () => void;
}

export default function Events({ onOpenReservation }: EventsProps) {
  const eventOfferings = [
    {
      id: "ev1",
      title: "Commercial & Portrait Shoots",
      description: "Book our entire studio space with absolute photography clearance. Includes access to our warm ambient light, architectural structures, and complimentary specialized brews.",
      duration: "Minimum 3 Hours",
      features: ["Natural light backdrops", "Aesthetic camera gear hire", "High-speed upload edit hub", "Double barista crew inclusion"],
      price: "₱1,500/hr",
      icon: <Camera className="w-5 h-5 text-caramel-light" />,
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "ev2",
      title: "Corporate Brainstorms & Offsites",
      description: "Elevate your team's remote performance. Transition from standard dull boards to our creative environment with fully unified projection displays and group catering.",
      duration: "Half-Day / Full-Day",
      features: ["Enterprise mesh internet connection", "Oat-blend cold brew carafes", "Full HDMI cast projection hook", "Quiet acoustic panels isolation"],
      price: "₱6,000 half-day",
      icon: <Users className="w-5 h-5 text-caramel-light" />,
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "ev3",
      title: "Artisanal Barista Bootcamps",
      description: "Host private specialty espresso brew workshops, latte art clinics, or sensory taste seminars for your close circle or community team members.",
      duration: "2-4 Hours Sessions",
      features: ["Direct manual espresso kit prep", "Steamed oat craft science", "Take-home coffee bean pouches", "Certificate of sensory boot"],
      price: "₱4,500 base rate",
      icon: <Award className="w-5 h-5 text-caramel-light" />,
      image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section 
      id="events" 
      className="relative py-24 sm:py-32 bg-cream-light text-espresso overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#fbf9f6] opacity-30 z-0 pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[30rem] h-[30rem] bg-caramel/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-[9px] tracking-widest text-caramel uppercase bg-caramel/10 border border-caramel/20 px-3.5 py-1 rounded-full inline-block mb-3.5">
            Exclusive Venue Hire
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#110603] tracking-tight mb-5">
            Private Space Rentals <br />
            <span className="font-serif italic text-caramel font-normal">
              & Private Bookings
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
            Choose our modern architectural setup for commercial photo productions, custom team workshops, and private studio rentals.
          </p>
        </div>

        {/* HIGHLY CRITICAL NOTICE BAR: Private Booking Only as detailed in guidelines */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto mb-16 p-5 sm:p-6 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-left flex items-start gap-4"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-700 flex-shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-display text-sm font-bold text-amber-900 flex items-center gap-2">
              Private Venue Reservations Only
            </h4>
            <p className="text-xs text-amber-800 leading-relaxed font-light mt-1.5">
              Please note that <strong className="font-semibold">Sip & Click operates on a walk-in basis for general coffee and workspace dining.</strong> We do not accept individual table reservations. Reservations are strictly limited to exclusive corporate offsites, commercial content media creations, workshops, and private venue hire.
            </p>
          </div>
        </motion.div>

        {/* Private bookings Cards display */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {eventOfferings.map((ev, idx) => (
            <motion.div
              key={ev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="flex flex-col justify-between bg-white/50 glass rounded-3xl overflow-hidden shadow-lg border border-[#eee5db] transition-all duration-300 text-left hover:shadow-xl card-shadow group"
            >
              {/* Event Image Banner with pricing */}
              <div className="relative h-56 w-full overflow-hidden bg-espresso-medium">
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent z-10" />
                <img
                  src={ev.image}
                  alt={ev.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-104"
                  referrerPolicy="no-referrer"
                />
                
                {/* Embedded Price tag */}
                <div className="absolute bottom-5 left-5 z-20 flex flex-col items-start leading-none">
                  <span className="font-mono text-[8px] uppercase tracking-widest text-[#faf6f0]/70">
                    Rental Tier
                  </span>
                  <span className="font-display text-lg font-bold text-[#faf6f0] mt-1">
                    {ev.price}
                  </span>
                </div>
              </div>

              {/* Event Core details */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 mb-3.5">
                    <div className="w-9 h-9 rounded-lg bg-caramel/10 flex items-center justify-center text-caramel">
                      {ev.icon}
                    </div>
                    <span className="font-mono text-[9px] text-[#b77a44] font-bold uppercase tracking-wider">
                      {ev.duration}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold text-espresso leading-snug mb-3">
                    {ev.title}
                  </h3>
                  
                  <p className="text-xs text-gray-600 font-light leading-relaxed mb-6">
                    {ev.description}
                  </p>
                </div>

                {/* Bullets lists of venue specifications */}
                <div className="pt-5 border-t border-cream-medium">
                  <p className="font-mono text-[9px] uppercase tracking-widest text-gray-400 font-semibold mb-3">
                    Includes access to:
                  </p>
                  <ul className="space-y-2">
                    {ev.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-xs text-gray-700 font-light">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global CTA Trigger box */}
        <div className="text-center mt-12">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenReservation}
            className="group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-caramel to-caramel-light text-espresso font-display font-bold text-xs tracking-wider uppercase px-12 py-5 rounded-full shadow-xl hover:shadow-caramel/25 select-none transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
            <Calendar className="w-4 h-4" />
            Reserve for Private Events
          </motion.button>
          
          <p className="font-sans text-[11px] text-gray-500 mt-4 leading-normal">
            For specific scheduling proposals, custom food menus, or visual tech requirements, <br />
            please consult our corporate managers directly at <strong className="font-medium text-espresso">studiocafe143@gmail.com</strong>
          </p>
        </div>

      </div>
    </section>
  );
}
