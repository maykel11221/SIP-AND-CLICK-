import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, Trash2, ShoppingBag, Plus, Minus, Send, 
  MapPin, Clock, CircleCheck, Sparkles, Copy, 
  Check, Mail, Table, Phone, User, ReceiptText 
} from "lucide-react";
import { useCart } from "../context/CartContext";

export default function CartCheckoutDrawer() {
  const targetEmail = "studiocafe143@gmail.com";
  const { 
    cartItems, 
    cartTotal, 
    cartCount, 
    updateQuantity, 
    removeFromCart, 
    clearCart, 
    isCartOpen, 
    setIsCartOpen 
  } = useCart();

  // Form states matching user request
  const [diningChoice, setDiningChoice] = useState<"dine-in" | "take-out">("dine-in");
  const [fullName, setFullName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [tableNumber, setTableNumber] = useState("");
  const [pickupTime, setPickupTime] = useState("15 mins");
  const [baristaNote, setBaristaNote] = useState("");

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const [copiedReceipt, setCopiedReceipt] = useState(false);
  const [generatedMailto, setGeneratedMailto] = useState("");

  if (!isCartOpen) return null;

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    const contactDigits = contactNumber.replace(/\D/g, "");
    if (!fullName.trim()) errors.fullName = "Name is required";
    if (!contactNumber.trim()) errors.contactNumber = "Mobile number is required";
    if (contactNumber.trim() && contactDigits.length < 10) errors.contactNumber = "Enter a valid mobile number";
    if (diningChoice === "dine-in" && !tableNumber.trim()) {
      errors.tableNumber = "Table or seating number is required";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Compile detailed text report and prepare mailto link
  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const timestamp = new Date().toLocaleString();
    
    // Formulate a beautiful, detailed text receipt
    let receiptText = `====================================\n`;
    receiptText += `       SIP & CLICK STUDIO CAFE      \n`;
    receiptText += `          CUSTOMER RECEIPT          \n`;
    receiptText += `====================================\n`;
    receiptText += `Date/Time: ${timestamp}\n`;
    receiptText += `Order Mode: ${diningChoice.toUpperCase()}\n`;
    receiptText += `Customer: ${fullName}\n`;
    receiptText += `Contact No: ${contactNumber}\n`;
    if (diningChoice === "dine-in") {
      receiptText += `Table / Seat #: ${tableNumber}\n`;
    } else {
      receiptText += `Estimated Pickup In: ${pickupTime}\n`;
    }
    if (baristaNote.trim()) {
      receiptText += `Note to Barista: ${baristaNote}\n`;
    }
    receiptText += `------------------------------------\n`;
    receiptText += `ITEMS ORDERED:\n\n`;

    cartItems.forEach((item, index) => {
      const optionDetails: string[] = [];
      if (item.options.temp) optionDetails.push(item.options.temp.toUpperCase());
      if (item.options.size) optionDetails.push(`Cup: ${item.options.size.toUpperCase()}`);
      if (item.options.portion) optionDetails.push(item.options.portion === "alaCarte" ? "À La Carte" : "Regular Combo");
      
      const optionStr = optionDetails.length > 0 ? ` [${optionDetails.join(" | ")}]` : "";
      
      receiptText += `${index + 1}. ${item.menuItem.name}${optionStr}\n`;
      receiptText += `   Qty: ${item.quantity} x ₱${item.calculatedPrice}\n`;
      
      if (item.addOns.length > 0) {
        receiptText += `   + Add-ons: ${item.addOns.map(a => `${a.name} (+₱${a.price})`).join(", ")}\n`;
      }
      receiptText += `   Subtotal: ₱${item.calculatedPrice * item.quantity}\n\n`;
    });

    receiptText += `------------------------------------\n`;
    receiptText += `Cart Subtotal: ₱${cartTotal}\n`;
    receiptText += `Service/Packaging: FREE\n`;
    receiptText += `Grand Total: ₱${cartTotal}\n`;
    receiptText += `====================================\n`;
    receiptText += `Thank you for ordering at Sip & Click!\n`;
    receiptText += `====================================`;

    // Package the mailto URL
    const subject = `[Order Receipt] Sip & Click Cafe - ${diningChoice.toUpperCase()} - ${fullName}`;
    const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(receiptText)}`;
    
    setGeneratedMailto(mailtoUrl);
    setIsSubmitSuccess(true);

    // Automatically trigger native mail app of user
    window.location.href = mailtoUrl;
  };

  const handleCopyReceiptToClipboard = () => {
    let rawText = `SIP & CLICK STUDIO CAFE ORDER RECEIPT\n`;
    rawText += `Email Target: ${targetEmail}\n\n`;
    rawText += `Order Mode: ${diningChoice.toUpperCase()}\n`;
    rawText += `Customer Name: ${fullName}\n`;
    rawText += `Contact No: ${contactNumber}\n`;
    if (diningChoice === "dine-in") {
      rawText += `Table/Seat No: ${tableNumber}\n`;
    } else {
      rawText += `Estimated Pickup: ${pickupTime}\n`;
    }
    if (baristaNote.trim()) {
      rawText += `Instructions: ${baristaNote}\n`;
    }
    rawText += `\nItems Details:\n`;
    cartItems.forEach(item => {
      const opt = item.options.temp ? ` [${item.options.temp}]` : "";
      rawText += `- ${item.quantity}x ${item.menuItem.name}${opt} - ₱${item.calculatedPrice * item.quantity}\n`;
      if (item.addOns.length > 0) {
        rawText += `  Add-ons: ${item.addOns.map(a => a.name).join(", ")}\n`;
      }
    });
    rawText += `\nTotal: ₱${cartTotal}`;

    navigator.clipboard.writeText(rawText);
    setCopiedReceipt(true);
    setTimeout(() => setCopiedReceipt(false), 2000);
  };

  const handleResetCheckout = () => {
    clearCart();
    setIsSubmitSuccess(false);
    setFullName("");
    setContactNumber("");
    setTableNumber("");
    setBaristaNote("");
    setIsCartOpen(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[110] flex justify-end">
        
        {/* Darkened fog overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartOpen(false)}
          className="absolute inset-0 bg-espresso/80 backdrop-blur-sm"
        />

        {/* Slide-over Sheet Drawer */}
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 30, stiffness: 220 }}
          className="relative w-full max-w-[480px] h-full bg-[#FAF8F5] text-espresso shadow-2xl flex flex-col z-20 border-l border-white/40"
        >
          {/* Header Area */}
          <div className="flex justify-between items-center px-6 py-5 border-b border-[#eee5db] bg-white">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-caramel/10 flex items-center justify-center text-caramel">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h3 className="font-display font-black text-base text-[#120603] uppercase tracking-wide leading-none">Your Basket</h3>
                <span className="font-mono text-[9px] text-gray-400 mt-1 uppercase tracking-widest block">{cartCount} Selected items</span>
              </div>
            </div>
            
            <button
              onClick={() => setIsCartOpen(false)}
              aria-label="Close basket"
              className="p-2.5 rounded-full hover:bg-gray-100 text-gray-500 hover:text-espresso transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form and Scroll body */}
          <div className="flex-grow overflow-y-auto p-6 space-y-6 scrollbar-thin">
            
            {isSubmitSuccess ? (
              /* ORDER CONVEX RECEIPT SCREEN */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6 text-center pt-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 flex items-center justify-center mx-auto mb-2.5">
                  <CircleCheck className="w-10 h-10 animate-bounce" />
                </div>
                
                <div className="space-y-1">
                  <h4 className="font-display font-extrabold text-xl text-[#120603]">Receipt Ready!</h4>
                  <p className="text-xs text-gray-500 max-w-sm mx-auto">
                    We've opened your local mail app to send the order directly to <strong>{targetEmail}</strong>.
                  </p>
                </div>

                {/* Simulated Digital Receipt Paper */}
                <div className="p-5 rounded-3xl bg-white border border-[#ebdccb] text-left text-xs font-mono relative overflow-hidden shadow-sm">
                  {/* Decorative Ticket Teeth lines */}
                  <div className="absolute top-0 left-0 w-full flex justify-between gap-1 overflow-hidden pointer-events-none mt-[-4px]">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <span key={i} className="w-3.5 h-3.5 rounded-full bg-[#FAF8F5] flex-shrink-0" />
                    ))}
                  </div>

                  <div className="space-y-4 pt-4 leading-relaxed">
                    <div className="text-center pb-3 border-b border-dashed border-gray-200">
                      <span className="font-display font-black text-sm tracking-wider uppercase text-caramel">Sip & Click Cafe</span>
                      <p className="text-[10px] text-gray-400 mt-0.5">Quezon City, Philippines</p>
                    </div>

                    <div className="space-y-1 text-gray-600">
                      <div><strong>Client:</strong> {fullName}</div>
                      <div><strong>Mobile:</strong> {contactNumber}</div>
                      <div><strong>Format:</strong> {diningChoice.toUpperCase()}</div>
                      {diningChoice === "dine-in" ? (
                        <div><strong>Table/Seat #:</strong> {tableNumber}</div>
                      ) : (
                        <div><strong>Ready in:</strong> {pickupTime}</div>
                      )}
                    </div>

                    <div className="border-t border-dashed border-gray-200 pt-3">
                      <p className="text-gray-400 text-[10px] uppercase font-bold mb-2">Item Details</p>
                      <div className="space-y-2">
                        {cartItems.map((item) => (
                          <div key={item.cartId} className="flex justify-between items-start text-gray-700">
                            <div>
                              <span>{item.quantity}x {item.menuItem.name}</span>
                              {item.options.temp && <span className="text-[9px] text-gray-400 block font-sans">Option: {item.options.temp}</span>}
                            </div>
                            <span>₱{item.calculatedPrice * item.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {baristaNote && (
                      <div className="border-t border-dashed border-gray-200 pt-3 text-gray-400 text-[10px]">
                        <strong>Notes:</strong> "{baristaNote}"
                      </div>
                    )}

                    <div className="border-t border-dashed border-gray-200 pt-3 flex justify-between items-center font-bold text-sm text-[#120603]">
                      <span>Grand Total</span>
                      <span className="text-caramel">₱{cartTotal}</span>
                    </div>
                  </div>
                </div>

                {/* Email Fail-safe instructions */}
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-left text-xs text-amber-900 leading-relaxed">
                  <div className="flex gap-2 items-center font-bold mb-1">
                    <ReceiptText className="w-4 h-4 text-caramel" /> Backup Order Delivery
                  </div>
                  If your mail client didn't open automatically, copy this receipt text and forward it directly to: <span className="font-mono bg-white px-1.5 py-0.5 rounded border font-semibold">{targetEmail}</span>.
                </div>

                {/* Copy Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={handleCopyReceiptToClipboard}
                    className="flex-grow flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-gray-300 hover:bg-white text-xs font-semibold select-none transition-all cursor-pointer"
                  >
                    {copiedReceipt ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-500" /> Copied Text
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" /> Copy Receipt Invoice
                      </>
                    )}
                  </button>
                  <a
                    href={generatedMailto}
                    className="flex-grow flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-espresso hover:bg-espresso-medium text-white text-xs font-semibold select-none transition-all text-center uppercase tracking-wide"
                  >
                    <Mail className="w-4 h-4" /> Resend via Email
                  </a>
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleResetCheckout}
                    className="w-full py-3 text-xs font-mono tracking-widest text-gray-400 hover:text-espresso underline cursor-pointer"
                  >
                    Clear Basket & Create New Order
                  </button>
                </div>

              </motion.div>
            ) : cartItems.length === 0 ? (
              /* EMPTY CART SCREEN */
              <div className="flex flex-col items-center justify-center text-center h-[60vh] space-y-5">
                <div className="w-16 h-16 rounded-full bg-cream-medium/40 flex items-center justify-center text-gray-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-semibold text-base text-gray-600">Basket is Empty</h4>
                  <p className="text-xs text-gray-400 max-w-[240px] leading-relaxed mx-auto">
                    Browse our curated specials, coffees, and delicious appetizers to start ordering.
                  </p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-3 rounded-full bg-espresso hover:bg-espresso-medium text-white text-xs font-semibold tracking-wider uppercase transition-colors shadow cursor-pointer"
                >
                  Explore Specials
                </button>
              </div>
            ) : (
              /* MAIN BASKET OVERVIEW SECTION & CHECKOUT FORM */
              <>
                {/* 1. Item listings grid */}
                <div className="space-y-3">
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-display font-black text-xs uppercase tracking-wider text-gray-500">Selected Specialties</h4>
                    <button
                      onClick={clearCart}
                      className="text-[10px] font-mono hover:text-red-500 uppercase tracking-widest flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Clear All
                    </button>
                  </div>

                  <div className="space-y-2.5 max-h-[190px] overflow-y-auto pr-1">
                    {cartItems.map((item) => {
                      const optLabelParts: string[] = [];
                      if (item.options.temp) optLabelParts.push(item.options.temp);
                      if (item.options.size) optLabelParts.push(`Cup: ${item.options.size}`);
                      if (item.options.portion) optLabelParts.push(item.options.portion === "alaCarte" ? "À la carte" : "Combo");
                      
                      const addonsLabel = item.addOns.map(a => a.name).join(", ");

                      return (
                        <div key={item.cartId} className="flex gap-3.5 p-3 rounded-2xl bg-white border border-[#eee5db]/60 shadow-sm relative group text-left">
                          <div className="w-14 h-14 rounded-xl overflow-hidden bg-cream-medium flex-shrink-0">
                            <img src={item.menuItem.image} alt={item.menuItem.name} className="w-full h-full object-cover" />
                          </div>
                          
                          <div className="flex-grow mt-0.5">
                            <h5 className="font-display font-extrabold text-xs text-espresso max-w-[190px] truncate leading-tight">{item.menuItem.name}</h5>
                            
                            {optLabelParts.length > 0 && (
                              <p className="text-[9px] text-gray-400 capitalize mt-0.5 font-medium leading-none">
                                {optLabelParts.join(" • ")}
                              </p>
                            )}

                            {addonsLabel && (
                              <p className="text-[9px] text-caramel font-light leading-snug mt-1 italic">
                                + {addonsLabel}
                              </p>
                            )}

                            <div className="flex items-center justify-between mt-2.5">
                              <span className="font-display font-black text-xs text-caramel">₱{item.calculatedPrice * item.quantity}</span>
                              <div className="flex items-center gap-2 bg-gray-50 px-2.5 py-1 rounded-lg border border-[#f0e6da]">
                                <button
                                  onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                                  className="text-gray-400 hover:text-espresso transition-colors"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="font-mono text-[10px] font-bold w-4 text-center">{item.quantity}</span>
                                <button
                                  onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                                  className="text-gray-400 hover:text-espresso transition-colors"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Quick remove button */}
                          <button
                            onClick={() => removeFromCart(item.cartId)}
                            aria-label={`Remove ${item.menuItem.name}`}
                            className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 p-1 rounded-md text-gray-400 hover:text-red-500 transition-all cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Jollibee Style Dining Option Selector */}
                <div className="space-y-3">
                  <h4 className="font-display font-black text-xs uppercase tracking-wider text-gray-500">Dining Style</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setDiningChoice("dine-in")}
                      className={`flex flex-col items-center justify-center p-3.5 rounded-2xl border cursor-pointer transition-all duration-300 ${
                        diningChoice === "dine-in"
                          ? "bg-espresso border-espresso text-white shadow"
                          : "bg-white border-[#eee5db] text-gray-500 hover:bg-white"
                      }`}
                    >
                      <Table className={`w-5 h-5 mb-1.5 ${diningChoice === "dine-in" ? "text-caramel" : "text-gray-400"}`} />
                      <span className="text-xs font-bold font-display uppercase tracking-wide">Dine In</span>
                      <span className="text-[9px] opacity-60 font-mono mt-0.5">Select Seating / Table</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDiningChoice("take-out")}
                      className={`flex flex-col items-center justify-center p-3.5 rounded-2xl border cursor-pointer transition-all duration-300 ${
                        diningChoice === "take-out"
                          ? "bg-espresso border-espresso text-white shadow"
                          : "bg-white border-[#eee5db] text-gray-500 hover:bg-white"
                      }`}
                    >
                      <Clock className={`w-5 h-5 mb-1.5 ${diningChoice === "take-out" ? "text-sky-400" : "text-gray-400"}`} />
                      <span className="text-xs font-bold font-display uppercase tracking-wide">Take Out</span>
                      <span className="text-[9px] opacity-60 font-mono mt-0.5">Quick To-Go / Pickup</span>
                    </button>
                  </div>
                </div>

                {/* 3. Customer Info Form parameters */}
                <form onSubmit={handleSubmitOrder} className="space-y-4 pt-1 text-left">
                  <h4 className="font-display font-black text-xs uppercase tracking-wider text-gray-500">Order Information Details</h4>

                  <div className="space-y-3.5">
                    {/* Customer Full Name */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400 font-bold font-mono">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Ex: John Garcia"
                          className={`w-full bg-white border ${formErrors.fullName ? "border-red-500" : "border-[#ebdccb]"} focus:border-caramel focus:outline-none rounded-xl py-3 px-10 text-xs text-espresso placeholder-gray-400`}
                        />
                      </div>
                      {formErrors.fullName && <p className="text-[9px] text-red-500 tracking-wide font-medium mt-0.5">{formErrors.fullName}</p>}
                    </div>

                    {/* Customer Contact Mobile */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400 font-bold font-mono">Mobile Contact</label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="tel"
                          required
                          value={contactNumber}
                          onChange={(e) => setContactNumber(e.target.value)}
                          placeholder="e.g. 0917 123 4567"
                          className={`w-full bg-white border ${formErrors.contactNumber ? "border-red-500" : "border-[#ebdccb]"} focus:border-caramel focus:outline-none rounded-xl py-3 px-10 text-xs text-espresso placeholder-gray-400`}
                        />
                      </div>
                      {formErrors.contactNumber && <p className="text-[9px] text-red-500 tracking-wide font-medium mt-0.5">{formErrors.contactNumber}</p>}
                    </div>

                    {/* Conditional input: Table Number for Dine-In Or Preparation time for Take-Out */}
                    {diningChoice === "dine-in" ? (
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-wider text-gray-400 font-bold font-mono">Table / Seat Number</label>
                        <div className="relative">
                          <Table className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <input
                            type="text"
                            required
                            value={tableNumber}
                            onChange={(e) => setTableNumber(e.target.value)}
                            placeholder="e.g. Table 4 / Bench Row B"
                            className={`w-full bg-white border ${formErrors.tableNumber ? "border-red-500" : "border-[#ebdccb]"} focus:border-caramel focus:outline-none rounded-xl py-3 px-10 text-xs text-espresso placeholder-gray-400`}
                          />
                        </div>
                        {formErrors.tableNumber && <p className="text-[9px] text-red-500 tracking-wide font-medium mt-0.5">{formErrors.tableNumber}</p>}
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-wider text-gray-400 font-bold font-mono">Desired Pickup Duration</label>
                        <div className="relative">
                          <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <select
                            value={pickupTime}
                            onChange={(e) => setPickupTime(e.target.value)}
                            className="w-full bg-white border border-[#ebdccb] focus:border-caramel focus:outline-none rounded-xl py-3 px-10 text-xs text-espresso appearance-none cursor-pointer"
                          >
                            <option value="15 mins">15 Minutes (Fastest)</option>
                            <option value="30 mins">30 Minutes</option>
                            <option value="45 mins">45 Minutes</option>
                            <option value="1 hour">1 Hour</option>
                          </select>
                        </div>
                      </div>
                    )}

                    {/* Special Instructions / Barista notes */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400 font-bold font-mono">Special Custom Instructions</label>
                      <textarea
                        value={baristaNote}
                        onChange={(e) => setBaristaNote(e.target.value)}
                        placeholder="Ex: Less sweet, light milk, split coffee cup..."
                        rows={2}
                        className="w-full bg-white border border-[#ebdccb] focus:border-caramel focus:outline-none rounded-xl py-3 px-4 text-xs text-espresso placeholder-gray-400 resize-none"
                      />
                    </div>
                  </div>

                  {/* Pricing Sum */}
                  <div className="pt-4 border-t border-[#eee5db]/80 space-y-2">
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Cart Subtotal</span>
                      <span>₱{cartTotal}</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Dining Mode Packaging / Fee</span>
                      <span className="text-emerald-600 font-bold">FREE</span>
                    </div>
                    <div className="flex justify-between items-baseline pt-1">
                      <span className="font-display font-black text-sm text-[#120603] uppercase">Grand Total</span>
                      <span className="font-display font-black text-lg text-caramel">₱{cartTotal}</span>
                    </div>
                  </div>

                  {/* Submission triggers Jollibee dynamic checkout experience */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full group flex items-center justify-center gap-2.5 py-4 bg-espresso hover:bg-espresso-medium text-white font-display font-medium text-xs tracking-wider uppercase rounded-full shadow-lg hover:shadow-xl transition-all cursor-pointer active:scale-97"
                    >
                      <Send className="w-4 h-4 text-caramel group-hover:animate-pulse" /> Dispatch & Send via Email
                    </button>
                  </div>
                </form>
              </>
            )}
            
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
