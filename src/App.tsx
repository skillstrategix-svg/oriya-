/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent, Fragment } from 'react';
import { Phone, MessageCircle, Star, ShieldCheck, Truck, ArrowRight, CheckCircle2, User, MapPin, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';

// --- ELEMENTOR-STYLE CONFIGURATION BLOCK ---
const CONFIG = {
  brandName: "Oriya LifeStyle",
  productTitle: "Old Money Polo",
  productDescription: "Crafted from premium Cherry Ribbed Cotton fabric with a 280+ GSM weight. Known for its exceptional durability and ultra-soft texture.",
  price: 1150,
  priceLabel: "Set of 2 Pieces",
  phoneNumber: "01718580360",
  deliveryChargeInsideDhaka: 60,
  deliveryChargeOutsideDhaka: 120,
  sizes: ["M", "L", "XL", "XXL"],
  sizeChart: [
    { size: "M", chest: "38", length: "27" },
    { size: "L", chest: "40", length: "28" },
    { size: "XL", chest: "42", length: "29" },
    { size: "XXL", chest: "44", length: "30" },
  ],
  images: [
    "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?q=80&w=1000&auto=format&fit=crop", 
    "https://images.unsplash.com/photo-1626497748470-2831819917ec?q=80&w=1000&auto=format&fit=crop", 
    "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=1000&auto=format&fit=crop", 
    "https://images.unsplash.com/photo-1598032895397-b9472444bf93?q=80&w=1000&auto=format&fit=crop", 
  ],
  stats: [
    { label: "Weight", value: "280+ GSM" },
    { label: "Quality", value: "Premium" },
    { label: "Fit", value: "Regular" }
  ],
  announcementText: "LIMITED STOCK AVAILABLE • PREMIUM CHERRY RIBBED COTTON • 280+ GSM • ESSENTIAL ELEGANCE • WORLDWIDE SHIPPING AVAILABLE"
};

export default function App() {
  const [step, setStep] = useState<'checkout' | 'success'>('checkout');
  const [deliveryType, setDeliveryType] = useState<'inside' | 'outside'>('inside');
  const [selectedQuantity, setSelectedQuantity] = useState<1 | 2>(2);
  const [selectedSize, setSelectedSize] = useState(CONFIG.sizes[1]); // Default to L
  const [formData, setFormData] = useState({ name: '', address: '', phone: '' });

  const productPrice = selectedQuantity === 1 ? 650 : 1150;
  const deliveryCharge = deliveryType === 'inside' ? CONFIG.deliveryChargeInsideDhaka : CONFIG.deliveryChargeOutsideDhaka;
  const totalPrice = productPrice + deliveryCharge;
  const whatsappUrl = `https://wa.me/${CONFIG.phoneNumber}`;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleOrder = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.address || !formData.phone) {
      alert("Please fill all the fields.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Use relative path for API to support subdirectory hosting
      const response = await fetch('api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          totalPrice,
          items: productPrice,
          deliveryCharge,
          quantity: selectedQuantity,
          size: selectedSize
        }),
      });

      if (!response.ok) {
        const text = await response.text();
        let errorMsg = 'Failed to place order';
        try {
          const errorData = JSON.parse(text);
          errorMsg = errorData.error || errorMsg;
        } catch (e) {
          console.error("Non-JSON error response:", text);
          errorMsg = `Server Error: ${response.status} ${response.statusText}`;
        }
        throw new Error(errorMsg);
      }

      setStep('success');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-brand-bg text-brand-ink font-serif flex items-center justify-center p-6 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-[2rem] p-12 shadow-2xl border border-black/5 space-y-8"
        >
          <div className="flex justify-center">
            <div className="bg-brand-gold/10 p-5 rounded-full">
              <CheckCircle2 size={64} className="text-brand-gold animate-bounce" />
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-4xl font-light uppercase tracking-widest text-brand-accent leading-tight">Order <br /> Successful</h2>
            <div className="w-12 h-[2px] bg-brand-gold mx-auto"></div>
            <p className="font-sans text-sm text-brand-ink/60 leading-relaxed uppercase tracking-widest">
              Thank you, <span className="text-brand-accent font-bold">{formData.name}</span>.<br />
              Your {CONFIG.brandName} order will be delivered to <br />
              <span className="font-bold">{formData.address}</span> very soon.
            </p>
          </div>
          <div className="pt-6">
            <button 
              onClick={() => setStep('checkout')}
              className="w-full bg-brand-accent text-white py-5 px-8 rounded-none font-sans text-xs font-bold uppercase tracking-[0.2em] hover:opacity-90 transition-opacity"
            >
              Return Home
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg text-brand-ink font-serif selection:bg-brand-gold selection:text-white">
      {/* Top Banner */}
      <div className="bg-brand-accent text-white py-2 text-center text-[10px] tracking-[0.3em] font-sans font-semibold uppercase overflow-hidden">
        <motion.p
          initial={{ x: "100%" }}
          animate={{ x: "-100%" }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="whitespace-nowrap"
        >
          {CONFIG.announcementText}
        </motion.p>
      </div>

      {/* Header */}
      <header className="pt-12 pb-8 text-center border-b border-black/5 mx-auto max-w-4xl px-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl md:text-5xl font-light tracking-[0.2em] uppercase font-serif transform transition-transform hover:scale-105 cursor-default">{CONFIG.productTitle}</h1>
          <p className="font-sans text-[11px] tracking-[0.4em] uppercase opacity-60 mt-2">Essential Elegance • Premium Comfort</p>
        </motion.div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 pb-32">
        
        {/* Product Details Block */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-16 items-start mb-24">
          
          {/* Photos Block */}
          <div className="grid grid-cols-2 gap-3">
            {CONFIG.images.map((src, i) => (
              <motion.div 
                key={src} 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="aspect-[3/4] overflow-hidden bg-[#e0dcd5] border border-black/5 rounded-sm"
              >
                <img src={src} alt={`${CONFIG.brandName} Item`} className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-700 hover:scale-105" referrerPolicy="no-referrer" />
              </motion.div>
            ))}
          </div>

          {/* Info Block */}
          <div className="space-y-10">
            <div className="space-y-2">
              <div className="flex items-center gap-1 text-brand-gold">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={10} fill="currentColor" stroke="none" />)}
              </div>
              <h2 className="text-3xl font-serif text-brand-accent uppercase tracking-wider">{CONFIG.productTitle}</h2>
            </div>

            <div className="w-10 h-[2px] bg-brand-gold"></div>

            <div className="space-y-6 font-sans text-sm leading-relaxed text-brand-ink/80">
              <div className="space-y-3">
                <b className="block text-brand-gold text-[11px] tracking-[0.2em] uppercase">Fabric Excellence</b>
                <p>{CONFIG.productDescription}</p>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-b border-black/10 py-6">
                {CONFIG.stats.map((stat) => (
                  <div key={stat.label} className="space-y-1">
                    <p className="text-[9px] uppercase tracking-widest opacity-50">{stat.label}</p>
                    <p className="text-[12px] font-bold">{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Variation Selection UI */}
              <div className="space-y-8 pt-4 border-t border-black/5">
                <div className="space-y-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Choose Bundle</span>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setSelectedQuantity(1)}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${selectedQuantity === 1 ? 'border-brand-gold bg-brand-gold/5 shadow-md' : 'border-black/5 bg-white opacity-60'}`}
                    >
                      <div className="text-[10px] font-bold uppercase tracking-widest mb-1">1 Piece</div>
                      <div className="text-lg font-serif">650 TK</div>
                    </button>
                    <button
                      onClick={() => setSelectedQuantity(2)}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${selectedQuantity === 2 ? 'border-brand-gold bg-brand-gold/5 shadow-md' : 'border-black/5 bg-white opacity-60'}`}
                    >
                      <div className="flex justify-between items-center">
                        <div className="text-[10px] font-bold uppercase tracking-widest mb-1">2 Pieces (Best Value)</div>
                        <div className="bg-brand-gold text-white text-[8px] px-1 rounded">HOT</div>
                      </div>
                      <div className="text-lg font-serif">1150 TK</div>
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Select Size</span>
                  <div className="flex gap-2">
                    {CONFIG.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-10 h-10 flex items-center justify-center text-[11px] font-bold rounded-lg border transition-all ${selectedSize === size ? 'bg-brand-accent text-white border-brand-accent scale-105 shadow-md' : 'bg-white text-brand-ink/40 border-black/10 hover:border-brand-gold/40'}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 p-4 bg-brand-gold/5 rounded-xl border border-brand-gold/10">
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Size Chart (Inches)</span>
                  <div className="grid grid-cols-3 gap-2 text-[10px] uppercase font-bold text-center">
                    <div key="h-size" className="opacity-40">Size</div>
                    <div key="h-chest" className="opacity-40">Chest</div>
                    <div key="h-len" className="opacity-40">Length</div>
                    {CONFIG.sizeChart.map((s) => (
                      <Fragment key={s.size}>
                        <div className={selectedSize === s.size ? 'text-brand-gold' : ''}>{s.size}</div>
                        <div className={selectedSize === s.size ? 'text-brand-gold' : ''}>{s.chest}</div>
                        <div className={selectedSize === s.size ? 'text-brand-gold' : ''}>{s.length}</div>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </div>

              <div className="bg-white p-8 border border-black/5 shadow-sm space-y-6">
                <div className="flex justify-between items-baseline">
                  <span className="font-sans text-[11px] font-bold uppercase tracking-widest opacity-40">Total ({selectedQuantity} Pieces)</span>
                  <span className="text-3xl font-serif text-brand-accent tracking-tighter">{productPrice} TK</span>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <a 
                    href={`tel:${CONFIG.phoneNumber}`}
                    className="flex items-center justify-center gap-2 bg-brand-accent text-white py-4 px-4 font-sans text-[10px] font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
                  >
                    <Phone size={14} /> Call Now
                  </a>
                  <a 
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-4 px-4 font-sans text-[10px] font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
                  >
                    <MessageCircle size={14} /> WhatsApp
                  </a>
                </div>

                <div className="flex items-center gap-3 text-[10px] font-sans font-bold uppercase tracking-widest text-brand-ink/40">
                  <ShieldCheck size={14} /> Buy with confidence • {CONFIG.brandName} Certified
                </div>
              </div>
          </div>
        </section>

        {/* Checkout Block */}
        <section id="checkout" className="max-w-4xl mx-auto border-t border-black/5 pt-20">
          <div className="text-center mb-12 space-y-4">
            <h3 className="font-serif text-4xl font-light uppercase tracking-[0.2em]">Acquire Now</h3>
            <div className="w-12 h-[1px] bg-brand-gold mx-auto"></div>
            <p className="font-sans text-[11px] tracking-[0.4em] uppercase opacity-40">Provid your details for distribution</p>
          </div>

          <div className="grid md:grid-cols-[1fr_0.8fr] gap-12 items-start">
            {/* Form Fields */}
            <form onSubmit={handleOrder} className="space-y-8 bg-white p-10 shadow-xl border border-black/5 rounded-2xl">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="font-sans text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 border-0 bg-transparent">
                    <User size={12} className="text-brand-gold" /> Full Name
                  </label>
                  <input 
                    type="text"
                    required
                    placeholder="Enter your name"
                    className="w-full bg-[#f8f7f4] border-none py-4 px-5 font-sans text-sm focus:ring-1 focus:ring-brand-gold outline-none rounded-lg"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <label className="font-sans text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 border-0 bg-transparent">
                    <Smartphone size={12} className="text-brand-gold" /> Phone Number
                  </label>
                  <input 
                    type="tel"
                    required
                    placeholder="Enter phone number" 
                    className="w-full bg-[#f8f7f4] border-none py-4 px-5 font-sans text-sm focus:ring-1 focus:ring-brand-gold outline-none rounded-lg"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <label className="font-sans text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 border-0 bg-transparent">
                    <MapPin size={12} className="text-brand-gold" /> Shipping Address
                  </label>
                  <textarea 
                    required
                    rows={3}
                    placeholder="Area, Street, House details..."
                    className="w-full bg-[#f8f7f4] border-none py-4 px-5 font-sans text-sm focus:ring-1 focus:ring-brand-gold outline-none rounded-lg"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#999]">Location Selection</label>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    type="button"
                    onClick={() => setDeliveryType('inside')}
                    className={`py-4 px-2 rounded-xl text-[11px] font-bold uppercase tracking-widest border transition-all ${deliveryType === 'inside' ? 'bg-brand-accent text-white border-brand-accent' : 'bg-white text-brand-accent border-black/10'}`}
                  >
                    In side dhaka (TK {CONFIG.deliveryChargeInsideDhaka})
                  </button>
                  <button 
                    type="button"
                    onClick={() => setDeliveryType('outside')}
                    className={`py-4 px-2 rounded-xl text-[11px] font-bold uppercase tracking-widest border transition-all ${deliveryType === 'outside' ? 'bg-brand-accent text-white border-brand-accent' : 'bg-white text-brand-accent border-black/10'}`}
                  >
                    out side dhaka (TK {CONFIG.deliveryChargeOutsideDhaka})
                  </button>
                </div>
              </div>

              {error && (
                <div className="p-4 bg-red-50 text-red-600 text-xs rounded-xl border border-red-100 flex items-center gap-2">
                  <ShieldCheck size={14} /> {error}
                </div>
              )}

              <button 
                type="submit"
                disabled={loading}
                className={`w-full bg-brand-gold text-white py-6 rounded-xl font-sans font-bold text-xs uppercase tracking-[0.3em] shadow-xl shadow-brand-gold/20 transition-all flex items-center justify-center gap-3 ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-[1.01] active:scale-[0.98]'}`}
              >
                {loading ? 'Processing Order...' : <>Place Order <ArrowRight size={16} /></>}
              </button>
            </form>

            {/* Billing Summary */}
            <div className="sticky top-24 bg-brand-accent text-white p-10 rounded-[2rem] shadow-2xl space-y-10">
              <div className="space-y-2">
                <h4 className="font-serif text-2xl font-light uppercase tracking-widest">Pricing Summary</h4>
                <div className="w-8 h-[2px] bg-brand-gold"></div>
              </div>

              <div className="space-y-5 font-sans">
                <div className="flex justify-between items-center opacity-60 text-[10px] uppercase tracking-widest">
                  <span>Selection</span>
                  <span className="text-brand-gold">{selectedQuantity} Pcs / Size: {selectedSize}</span>
                </div>
                <div className="flex justify-between items-center opacity-60 text-xs uppercase tracking-widest">
                  <span>Product Bill</span>
                  <span>{productPrice} TK</span>
                </div>
                <div className="flex justify-between items-center opacity-60 text-xs uppercase tracking-widest">
                  <span>Delivery Charge</span>
                  <span>{deliveryCharge} TK</span>
                </div>
                <div className="h-[1px] bg-white/10 my-4"></div>
                <div className="flex justify-between items-end">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Total Payable</span>
                  <span className="text-4xl font-serif tracking-tighter text-brand-gold">{totalPrice} TK</span>
                </div>
              </div>

              <div className="pt-6 space-y-4">
                <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-widest text-white/50">
                  <Truck size={14} className="text-brand-gold" /> Estimated: 2-3 Work Days
                </div>
                <p className="text-[9px] opacity-40 leading-relaxed font-sans uppercase tracking-[0.1em]">
                  Premium quality assurance by {CONFIG.brandName}. Cash on delivery for your peace of mind.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-brand-accent text-white/40 py-16 px-6 text-center border-t border-white/5">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="font-serif text-2xl font-light tracking-[0.4em] uppercase text-white/80">{CONFIG.brandName}</h2>
          <div className="font-sans text-[9px] font-bold uppercase tracking-[0.3em] space-y-2">
            <p>© {new Date().getFullYear()} {CONFIG.brandName.toUpperCase()} PVT LTD</p>
            <p>HOTLINE: {CONFIG.phoneNumber}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
