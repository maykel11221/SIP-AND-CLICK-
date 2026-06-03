import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import BondWithUs from "./components/BondWithUs";
import Gallery from "./components/Gallery";
import Events from "./components/Events";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import InquiryModal from "./components/InquiryModal";
import { CartProvider } from "./context/CartContext";
import ConfigureOrderModal from "./components/ConfigureOrderModal";
import CartCheckoutDrawer from "./components/CartCheckoutDrawer";

export default function App() {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  // Smooth scroll handler designed for section jumps with offsets
  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // Navbar height offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elRect = el.getBoundingClientRect().top;
      const elPosition = elRect - bodyRect;
      window.scrollTo({
        top: elPosition - offset,
        behavior: "smooth"
      });
    }
  };

  return (
    <CartProvider>
      <div id="app-root" className="min-h-screen bg-espresso text-cream-light font-sans selection:bg-caramel selection:text-espresso overflow-x-hidden antialiased">
        {/* Premium Ambient Header (Sticky/Glass) */}
        <Navbar onOpenReservation={() => setIsInquiryOpen(true)} />

        {/* Main Sections Stack */}
        <main className="relative">
          {/* Core Hero Slider Area */}
          <Hero 
            onViewMenu={() => handleScrollToSection("menu")} 
            onOpenReservation={() => setIsInquiryOpen(true)} 
          />

          {/* Brand story / Heritage */}
          <About />

          {/* Detailed Curated Menu Grid (Coffees, Meals, Pastries, Snacks & Add-ons) */}
          <Menu />

          {/* Interactive Social Media Life Montage & Circle Join */}
          <BondWithUs />

          {/* curated portfolio of space & coffee clicks */}
          <Gallery />

          {/* Timelines and rates of private rentals */}
          <Events onOpenReservation={() => setIsInquiryOpen(true)} />

          {/* Address metadata blocks and location guide */}
          <Contact />
        </main>

        {/* Minimal Understated footer */}
        <Footer />

        {/* Shared Inquiry/Reservation slide-in overlay */}
        <InquiryModal 
          isOpen={isInquiryOpen} 
          onClose={() => setIsInquiryOpen(false)} 
        />

        {/* Jollibee Style Interactive Order Modals */}
        <ConfigureOrderModal />
        <CartCheckoutDrawer />
      </div>
    </CartProvider>
  );
}
