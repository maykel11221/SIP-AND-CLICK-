import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Camera, Eye, X, ChevronLeft, ChevronRight, SlidersHorizontal, Instagram } from "lucide-react";
import { GALLERY, GalleryItem } from "../data";

export default function Gallery() {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex + 1) % GALLERY.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex(
        (activePhotoIndex - 1 + GALLERY.length) % GALLERY.length
      );
    }
  };

  return (
    <section 
      id="gallery" 
      className="relative py-24 bg-cream-light text-espresso overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[40px] text-[#120603] fill-current"
        >
          <path d="M1200 0L0 0 0 120z" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        
        {/* Title and Instagram Handle link */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div className="text-left">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#110603] tracking-tight">
              Captures <br />
              <span className="font-serif italic text-caramel font-normal">
                of the Studio Café
              </span>
            </h2>
          </div>

          <a
            href="https://instagram.com/sip.n.click"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-cream-dark/40 hover:border-caramel hover:text-caramel text-xs font-mono tracking-wider transition-all duration-300"
          >
            <Instagram className="w-4 h-4 text-rose-500" />
            @sip.n.click
          </a>
        </div>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-start"
        >
          <AnimatePresence mode="popLayout">
            {GALLERY.map((photo, idx) => (
              <motion.div
                layout
                key={photo.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -5 }}
                onClick={() => setActivePhotoIndex(idx)}
                className="group relative rounded-3xl overflow-hidden shadow-md cursor-pointer border border-[#eee5db] bg-white flex flex-col"
              >
                {/* Visual Lens highlight glare details */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent rotate-45 transform translate-y-full group-hover:translate-y-[-100%] transition-transform duration-1000 ease-in-out pointer-events-none" />
                
                {/* Photo Blur Overlay on Hover */}
                <div className="absolute inset-0 bg-black/40 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 select-none shadow-xl"
                  >
                    <Eye className="w-5 h-5" />
                  </motion.div>
                </div>

                <div className="w-full aspect-[4/3] overflow-hidden">
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700 block"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Info Overlay Panel bottom card */}
                <div className="absolute bottom-4 left-4 right-4 z-20 p-4 border border-white/5 bg-black/45 backdrop-blur-md rounded-2xl transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="font-mono text-[8px] tracking-widest text-caramel-light uppercase">
                    Lifestyle Session
                  </span>
                  <p className="text-white text-xs font-sans mt-1 leading-snug">
                    {photo.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Full screen Immersive LightBox Overlay */}
        <AnimatePresence>
          {activePhotoIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 z-50 backdrop-blur-xl flex items-center justify-center p-4 select-none"
              onClick={() => setActivePhotoIndex(null)}
            >
              {/* Close controls button */}
              <button
                onClick={() => setActivePhotoIndex(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors"
               >
                <X className="w-5 h-5" />
              </button>

              {/* Core interactive slider container */}
              <div className="relative max-w-4xl w-full flex flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: "spring", damping: 30 }}
                  className="relative max-h-[82vh] max-w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-zinc-950 flex items-center justify-center"
                >
                  <img
                    src={GALLERY[activePhotoIndex].url}
                    alt={GALLERY[activePhotoIndex].caption}
                    className="max-h-[80vh] max-w-full w-auto h-auto object-contain block"
                    referrerPolicy="no-referrer"
                  />

                  {/* Caption banner details at bottom overlay of slider */}
                  <div className="absolute bottom-0 left-0 w-full p-6 sm:p-8 bg-gradient-to-t from-black via-black/80 to-transparent text-left text-white">
                    <span className="font-mono text-[10px] tracking-widest text-caramel-light uppercase">
                      Curator Note ({activePhotoIndex + 1} / {GALLERY.length})
                    </span>
                    <p className="text-sm sm:text-base font-light text-cream-light/95 leading-relaxed mt-1">
                      {GALLERY[activePhotoIndex].caption}
                    </p>
                  </div>
                </motion.div>

                {/* Left & Right Interactive Buttons */}
                <button
                  onClick={handlePrev}
                  className="absolute left-[-20px] sm:left-[-60px] top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-[-20px] sm:right-[-60px] top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
