import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Minus, Plus, Sparkles, Coffee, Snowflake, Check, Layers } from "lucide-react";
import { useCart } from "../context/CartContext";
import { MenuItem, ADDONS, AddOn } from "../data";

export default function ConfigureOrderModal() {
  const { selectedItemToConfigure, setSelectedItemToConfigure, addToCart, setIsCartOpen } = useCart();
  
  const [quantity, setQuantity] = useState(1);
  const [selectedTemp, setSelectedTemp] = useState<"hot" | "cold" | undefined>(undefined);
  const [selectedSize, setSelectedSize] = useState<"small" | "large" | undefined>(undefined);
  const [selectedPortion, setSelectedPortion] = useState<"alaCarte" | "regular" | undefined>(undefined);
  const [selectedAddOns, setSelectedAddOns] = useState<AddOn[]>([]);

  // Reset states when item changes
  useEffect(() => {
    if (selectedItemToConfigure) {
      setQuantity(1);
      setSelectedAddOns([]);
      
      const item = selectedItemToConfigure;
      
      // Auto-set default selections based on pricing availability
      if (item.priceWithOption) {
        if (item.priceWithOption.hot !== undefined) {
          setSelectedTemp("hot");
        } else if (item.priceWithOption.cold !== undefined) {
          setSelectedTemp("cold");
        } else {
          setSelectedTemp(undefined);
        }

        if (item.priceWithOption.small !== undefined) {
          setSelectedSize("small");
        } else {
          setSelectedSize(undefined);
        }

        if (item.priceWithOption.alaCarte !== undefined) {
          setSelectedPortion("alaCarte");
        } else if (item.priceWithOption.regular !== undefined) {
          setSelectedPortion("regular");
        } else {
          setSelectedPortion(undefined);
        }
      } else {
        setSelectedTemp(undefined);
        setSelectedSize(undefined);
        setSelectedPortion(undefined);
      }
    }
  }, [selectedItemToConfigure]);

  if (!selectedItemToConfigure) return null;

  const item = selectedItemToConfigure;

  // Determine which add-on types to show
  let availableAddOns: AddOn[] = [];
  if (item.id.startsWith("c-") || item.id.toLowerCase().includes("spanish") || item.id.toLowerCase().includes("blend") || item.id.toLowerCase().includes("brew") || item.id.toLowerCase().includes("espresso")) {
    availableAddOns = ADDONS.filter(a => a.category === "coffee");
  } else if (item.id.startsWith("nc-") || item.id.toLowerCase().includes("matcha") || item.id.toLowerCase().includes("frappe") || item.id.toLowerCase().includes("strawberry")) {
    availableAddOns = ADDONS.filter(a => a.category === "drink");
  } else if (item.id.toLowerCase().includes("boneless") || item.id.startsWith("rm-") || item.id.startsWith("sn-") || item.id.toLowerCase().includes("chicken") || item.id.toLowerCase().includes("fries") || item.id.toLowerCase().includes("nachos") || item.id.toLowerCase().includes("sandwich")) {
    availableAddOns = ADDONS.filter(a => a.category === "meal");
  } else {
    // general pastries
    availableAddOns = ADDONS.filter(a => a.category === "drink" || a.category === "coffee").filter((v, i, a) => a.findIndex(t => t.name === v.name) === i);
  }

  // Calculate live item price for one unit
  let currentBasePrice = item.price || 0;
  if (item.priceWithOption) {
    if (selectedTemp === "hot" && item.priceWithOption.hot !== undefined) {
      currentBasePrice = item.priceWithOption.hot;
    } else if (selectedTemp === "cold" && item.priceWithOption.cold !== undefined) {
      currentBasePrice = item.priceWithOption.cold;
    } else if (selectedSize === "small" && item.priceWithOption.small !== undefined) {
      currentBasePrice = item.priceWithOption.small;
    } else if (selectedSize === "large" && item.priceWithOption.large !== undefined) {
      currentBasePrice = item.priceWithOption.large;
    } else if (selectedPortion === "alaCarte" && item.priceWithOption.alaCarte !== undefined) {
      currentBasePrice = item.priceWithOption.alaCarte;
    } else if (selectedPortion === "regular" && item.priceWithOption.regular !== undefined) {
      currentBasePrice = item.priceWithOption.regular;
    } else {
      currentBasePrice = item.priceWithOption.single || 
                         item.priceWithOption.hot || 
                         item.priceWithOption.cold || 
                         item.priceWithOption.regular || 
                         item.priceWithOption.alaCarte || 
                         item.priceWithOption.small || 
                         0;
    }
  }

  const addOnsTotal = selectedAddOns.reduce((sum, ad) => sum + ad.price, 0);
  const singleItemTotal = currentBasePrice + addOnsTotal;
  const runningTotal = singleItemTotal * quantity;

  const handleToggleAddOn = (addon: AddOn) => {
    setSelectedAddOns(prev => {
      const exists = prev.some(a => a.id === addon.id);
      if (exists) {
        return prev.filter(a => a.id !== addon.id);
      } else {
        return [...prev, addon];
      }
    });
  };

  const handleAddToCart = () => {
    addToCart(
      item,
      quantity,
      { temp: selectedTemp, size: selectedSize, portion: selectedPortion },
      selectedAddOns
    );
    setIsCartOpen(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedItemToConfigure(null)}
          className="absolute inset-0 bg-[#120603]/85 backdrop-blur-sm"
        />

        {/* Modal Sheet Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.15 }}
          className="relative w-full max-w-lg bg-cream-light text-espresso rounded-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col border border-white/40"
        >
          {/* Accent spotlight */}
          <div className="absolute top-[-30%] left-1/2 -translate-x-1/2 w-[35rem] h-[35rem] bg-caramel/10 rounded-full blur-[100px] pointer-events-none" />

          {/* Header Bar */}
          <div className="relative z-10 flex justify-between items-center px-6 pt-6 pb-2">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-caramel/10 border border-caramel/20 text-caramel font-mono text-[9px] font-bold tracking-wider uppercase">
              <Sparkles className="w-3 h-3 text-caramel fill-current" /> Customize Order
            </span>
            <button
              onClick={() => setSelectedItemToConfigure(null)}
              aria-label="Close order customizer"
              className="p-2 rounded-full bg-espresso-medium/10 text-espresso hover:bg-espresso hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive Form Panel Scrollbody */}
          <div className="overflow-y-auto px-6 pb-20 flex-grow relative z-10 space-y-6 scrollbar-thin">
            
            {/* Main Item Visual Summary */}
            <div className="flex gap-4 p-4 rounded-3xl bg-white/60 border border-[#eee5db]/60 card-shadow">
              <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 bg-cream-dark">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="text-left flex flex-col justify-center">
                <h3 className="font-display text-lg font-bold text-espresso leading-tight">{item.name}</h3>
                <p className="text-xs text-gray-500 font-light mt-1 line-clamp-2 leading-relaxed">{item.description}</p>
                <div className="mt-2 text-caramel font-display font-bold text-sm">
                  ₱{currentBasePrice} <span className="text-[10px] text-gray-400 font-mono font-normal">Base</span>
                </div>
              </div>
            </div>

            {/* Custom Option: Temperature Selection */}
            {item.priceWithOption && (item.priceWithOption.hot !== undefined || item.priceWithOption.cold !== undefined) && (
              <div className="text-left space-y-2.5">
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-caramel" /> Temperature Preference
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {item.priceWithOption.hot !== undefined && (
                    <button
                      onClick={() => setSelectedTemp("hot")}
                      className={`flex items-center justify-between p-3.5 rounded-2xl border text-xs font-semibold cursor-pointer transition-all duration-300 ${
                        selectedTemp === "hot"
                          ? "bg-espresso border-espresso text-white shadow-md"
                          : "bg-white/40 border-[#eee5db] text-[#4a3a36] hover:bg-white"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Coffee className="w-4 h-4 text-caramel" /> Hot Brew
                      </span>
                      <span className="font-mono text-[10px] opacity-80">₱{item.priceWithOption.hot}</span>
                    </button>
                  )}
                  {item.priceWithOption.cold !== undefined && (
                    <button
                      onClick={() => setSelectedTemp("cold")}
                      className={`flex items-center justify-between p-3.5 rounded-2xl border text-xs font-semibold cursor-pointer transition-all duration-300 ${
                        selectedTemp === "cold"
                          ? "bg-espresso border-espresso text-white shadow-md"
                          : "bg-white/40 border-[#eee5db] text-[#4a3a36] hover:bg-white"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Snowflake className="w-4 h-4 text-sky-500 animate-spin" style={{ animationDuration: '10s' }} /> Cold Iced
                      </span>
                      <span className="font-mono text-[10px] opacity-80">₱{item.priceWithOption.cold}</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Custom Option: Size Selection */}
            {item.priceWithOption && (item.priceWithOption.small !== undefined || item.priceWithOption.large !== undefined) && (
              <div className="text-left space-y-2.5">
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-caramel" /> Select Cup Size
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {item.priceWithOption.small !== undefined && (
                    <button
                      onClick={() => setSelectedSize("small")}
                      className={`flex items-center justify-between p-3.5 rounded-2xl border text-xs font-semibold cursor-pointer transition-all duration-300 ${
                        selectedSize === "small"
                          ? "bg-espresso border-espresso text-white shadow-md"
                          : "bg-white/40 border-[#eee5db] text-[#4a3a36] hover:bg-white"
                      }`}
                    >
                      <span>Small / Medium</span>
                      <span className="font-mono text-[10px] opacity-80">₱{item.priceWithOption.small}</span>
                    </button>
                  )}
                  {item.priceWithOption.large !== undefined && (
                    <button
                      onClick={() => setSelectedSize("large")}
                      className={`flex items-center justify-between p-3.5 rounded-2xl border text-xs font-semibold cursor-pointer transition-all duration-300 ${
                        selectedSize === "large"
                          ? "bg-espresso border-espresso text-white shadow-md"
                          : "bg-white/40 border-[#eee5db] text-[#4a3a36] hover:bg-white"
                      }`}
                    >
                      <span>Large / Grande</span>
                      <span className="font-mono text-[10px] opacity-80">₱{item.priceWithOption.large}</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Custom Option: Meal Type Selection */}
            {item.priceWithOption && (item.priceWithOption.alaCarte !== undefined || item.priceWithOption.regular !== undefined) && (
              <div className="text-left space-y-2.5">
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-caramel" /> Portion Format
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {item.priceWithOption.alaCarte !== undefined && (
                    <button
                      onClick={() => setSelectedPortion("alaCarte")}
                      className={`flex items-center justify-between p-3.5 rounded-2xl border text-xs font-semibold cursor-pointer transition-all duration-300 ${
                        selectedPortion === "alaCarte"
                          ? "bg-espresso border-espresso text-white shadow-md"
                          : "bg-white/40 border-[#eee5db] text-[#4a3a36] hover:bg-white"
                      }`}
                    >
                      <span>À La Carte Only</span>
                      <span className="font-mono text-[10px] opacity-80">₱{item.priceWithOption.alaCarte}</span>
                    </button>
                  )}
                  {item.priceWithOption.regular !== undefined && (
                    <button
                      onClick={() => setSelectedPortion("regular")}
                      className={`flex items-center justify-between p-3.5 rounded-2xl border text-xs font-semibold cursor-pointer transition-all duration-300 ${
                        selectedPortion === "regular"
                          ? "bg-espresso border-espresso text-white shadow-md"
                          : "bg-white/40 border-[#eee5db] text-[#4a3a36] hover:bg-white"
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-caramel" /> Regular Meal Combo
                      </span>
                      <span className="font-mono text-[10px] opacity-80">₱{item.priceWithOption.regular}</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Add-ons List Options (Checks) */}
            {availableAddOns.length > 0 && (
              <div className="text-left space-y-2.5">
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-caramel" /> Elevate your Order (Add-ons)
                </h4>
                <div className="grid grid-cols-1 gap-2">
                  {availableAddOns.map((addon) => {
                    const isSelected = selectedAddOns.some(a => a.id === addon.id);
                    return (
                      <button
                        key={addon.id}
                        onClick={() => handleToggleAddOn(addon)}
                        className={`flex items-center justify-between p-3 rounded-xl border text-xs cursor-pointer transition-all duration-200 ${
                          isSelected
                            ? "bg-[#C68E5A]/10 border-caramel shadow-sm font-semibold"
                            : "bg-white/30 border-[#eee5db]/80 text-[#4a3a36] hover:bg-white/50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                            isSelected ? "bg-caramel border-caramel text-white" : "border-[#ccc0b0]"
                          }`}>
                            {isSelected && <Check className="w-2.5 h-2.5 stroke-[4.5]" />}
                          </div>
                          <span>{addon.name}</span>
                        </div>
                        <span className="font-mono text-[10px] text-caramel-light font-bold">+ ₱{addon.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Item Counter / Quantity Selection and Stepper */}
            <div className="pt-4 border-t border-[#eee5db]/60 flex items-center justify-between">
              <span className="font-display font-bold text-xs uppercase tracking-wider text-gray-700">Quantity Select</span>
              <div className="flex items-center gap-4 bg-white/80 border border-[#eee5db] px-4 py-2 rounded-2xl shadow-sm">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 text-espresso transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  disabled={quantity <= 1}
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-mono text-sm font-bold w-6 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 text-espresso transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

          {/* Sticky Bottom Slider Order Call to Action Drawer */}
          <div className="absolute bottom-0 left-0 w-full bg-white/80 backdrop-blur-md px-6 py-4 border-t border-[#eee5db] flex items-center justify-between z-20">
            <div className="text-left">
              <span className="text-[9px] uppercase tracking-widest text-gray-400 font-mono">Running Total</span>
              <div className="font-display text-lg font-black text-espresso">₱{runningTotal}</div>
            </div>
            <button
              onClick={handleAddToCart}
              className="flex items-center gap-2 px-8 py-3.5 bg-espresso hover:bg-espresso-medium text-white rounded-full font-display font-medium text-xs tracking-wider uppercase shadow-lg hover:shadow-xl transition-all active:scale-97 cursor-pointer"
            >
              Add to Cart <Plus className="w-4 h-4" />
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
