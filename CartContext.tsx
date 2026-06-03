import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, User, Mail, ShieldAlert, Send, CheckCircle } from "lucide-react";

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InquiryModal({ isOpen, onClose }: InquiryModalProps) {
  const targetEmail = "studiocafe143@gmail.com";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tier, setTier] = useState("ev1");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [generatedMailto, setGeneratedMailto] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !date.trim()) return;

    setLoading(true);
    const selectedTier = {
      ev1: "Commercial & Portrait Media Shoots (P1,500/hr)",
      ev2: "Corporate Team Brainstorm & Study Offsite (P6,000/half-day)",
      ev3: "Custom Barista Latte Art Bootcamps (P4,500 base)",
      ev4: "Full Physical Studio Cafe Takeover (Custom Rates)",
    }[tier];

    const body = [
      "Sip & Click private booking inquiry",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Preferred date: ${date}`,
      `Venue offering: ${selectedTier}`,
      "",
      "Event notes:",
      message.trim() || "No additional notes provided.",
    ].join("\n");

    const subject = `Private booking inquiry - ${name}`;
    const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setGeneratedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
    setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 450);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setTier("ev1");
    setDate("");
    setMessage("");
    setDone(false);
    setGeneratedMailto("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur Layer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl"
          />

          {/* Modal Container Wrapper centering element */}
          <div className="fixed inset-0 z-[60] overflow-y-auto flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative w-full max-w-lg rounded-3xl bg-[#1c0f0a]/95 text-cream-light border border-white/10 shadow-2xl p-6 sm:p-8 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Highlight spotlight glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-caramel/10 rounded-full blur-2xl pointer-events-none" />

              {/* Close Button Anchor */}
              <button
                onClick={onClose}
                aria-label="Close inquiry form"
                className="absolute top-5 right-5 p-1.5 rounded-full bg-white/5 hover:bg-white/15 text-cream-dark hover:text-white transition-colors border border-white/5 focus:outline-none"
              >
                <X className="w-4 h-4" />
              </button>

              {!done ? (
                /* Dynamic reservation form */
                <form onSubmit={handleSubmit} className="text-left">
                  {/* Decorative Title */}
                  <div className="mb-6">
                    <span className="font-mono text-[8px] tracking-widest text-caramel-light uppercase bg-white/5 border border-white/10 px-3 py-1 rounded-full inline-block mb-3">
                      Exclusive Venue Bookings
                    </span>
                    <h3 className="font-display text-2xl font-extrabold text-white tracking-tight leading-snug">
                      Inquire Venue Space
                    </h3>
                  </div>

                  {/* High critical warnings bar detailed in rules */}
                  <div className="mb-5 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/15 flex items-start gap-2.5">
                    <ShieldAlert className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                    <p className="text-[10px] text-amber-200/90 leading-relaxed font-light">
                      <strong>Walk-ins Welcome:</strong> Individual tables do not need reservations. This form prepares an email inquiry for exclusive photoshoots, private offsite hosting, and barista training workshops.
                    </p>
                  </div>

                  {/* Form fields layout */}
                  <div className="space-y-4">
                    {/* Name Field */}
                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-widest text-cream-dark/60 font-semibold mb-2">
                        Full Name / Event Organiser
                      </label>
                      <div className="relative">
                        <User className="absolute left-4.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-dark/40" />
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alexandra Dela Cruz"
                          className="w-full bg-[#120603]/80 border border-white/10 focus:border-caramel rounded-xl py-3 px-5 pl-11 text-xs text-cream-light placeholder-cream-dark/30 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Email Field */}
                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-widest text-cream-dark/60 font-semibold mb-2">
                        Creator / Corporate Email
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-4.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-dark/40" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@creativefirm.com"
                          className="w-full bg-[#120603]/80 border border-white/10 focus:border-caramel rounded-xl py-3 px-5 pl-11 text-xs text-cream-light placeholder-cream-dark/30 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Booking package Tier selector */}
                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-widest text-cream-dark/60 font-semibold mb-2">
                        Select Venue Offering
                      </label>
                      <select
                        value={tier}
                        onChange={(e) => setTier(e.target.value)}
                        className="w-full bg-[#120603]/80 border border-white/10 focus:border-caramel rounded-xl py-3.5 px-4 text-xs text-cream-light focus:outline-none transition-colors"
                      >
                        <option value="ev1">Commercial & Portrait Media Shoots (P1,500/hr)</option>
                        <option value="ev2">Corporate Team Brainstorm & Study Offsite (P6,000/half)</option>
                        <option value="ev3">Custom Barista Latte Art Bootcamps (P4,500 base)</option>
                        <option value="ev4">Full Physical Studio Cafe Takeover (Custom Rates)</option>
                      </select>
                    </div>

                    {/* Date picker */}
                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-widest text-cream-dark/60 font-semibold mb-2">
                        Preferred Event Date
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-4.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-dark/40 pointer-events-none" />
                        <input
                          type="date"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full bg-[#120603]/80 border border-white/10 focus:border-caramel rounded-xl py-3 px-5 pl-11 text-xs text-cream-light focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Conceptual notes description message */}
                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-widest text-cream-dark/60 font-semibold mb-2">
                        Tell us about your Event Conceptualization
                      </label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Please describe technical visual caster setup, food menu, audio guidelines or camera hires..."
                        className="w-full bg-[#120603]/80 border border-white/10 focus:border-caramel rounded-xl py-3.5 px-4 text-xs text-cream-light placeholder-cream-dark/30 focus:outline-none transition-colors resize-none"
                      />
                    </div>
                  </div>

                  {/* Submission dispatch triggers */}
                  <div className="mt-8 flex gap-3 h-12">
                    <button
                      type="button"
                      onClick={onClose}
                      className="w-1/3 border border-white/10 hover:bg-white/5 rounded-xl text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer text-center"
                    >
                      Dismiss
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-grow group flex items-center justify-center gap-2 bg-gradient-to-r from-caramel to-caramel-light text-espresso font-display font-bold text-xs tracking-wider uppercase rounded-xl shadow-lg hover:shadow-caramel/25 select-none transition-all duration-300 pointer-events-auto cursor-pointer"
                    >
                      {loading ? (
                        <span className="w-5 h-5 rounded-full border-2 border-espresso border-t-transparent animate-spin" />
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                          Send Venue Inquiry
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                /* Interactive Booking Confirmation invoice dashboard */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center flex flex-col items-center"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 animate-bounce">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  
                  <span className="font-mono text-[8px] tracking-[0.2em] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full uppercase mb-4 inline-block">
                    Email Draft Ready
                  </span>
                  
                  <h3 className="font-display text-xl font-bold text-white mb-3">
                    Private Inquiry Prepared
                  </h3>
                  
                  <p className="text-xs text-cream-dark/75 leading-relaxed max-w-sm mb-8 font-light">
                    Thank you <strong className="text-white font-medium">{name}</strong>. Your mail app should open with a private booking inquiry for <strong className="text-white font-medium">{date}</strong> addressed to <span className="text-caramel-light font-mono underline">{targetEmail}</span>.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 w-full">
                    <a
                      href={generatedMailto}
                      className="flex-1 px-6 py-3.5 bg-gradient-to-r from-caramel to-caramel-light text-espresso font-display font-bold text-xs tracking-wider uppercase rounded-full shadow-lg hover:shadow-caramel/25 select-none transition-all duration-300 text-center"
                    >
                      Open Email Draft
                    </a>
                    <button
                      onClick={handleReset}
                      className="flex-1 px-6 py-3.5 border border-white/10 text-cream-light font-display font-bold text-xs tracking-wider uppercase rounded-full hover:bg-white/5 select-none transition-all duration-300"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
