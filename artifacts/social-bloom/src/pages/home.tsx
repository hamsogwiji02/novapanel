import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  SiInstagram, 
  SiYoutube, 
  SiTiktok, 
  SiFacebook, 
  SiX, 
  SiTelegram,
  SiWhatsapp
} from "react-icons/si";
import { 
  CheckCircle2, 
  Zap, 
  ShieldCheck, 
  Clock, 
  Star, 
  ChevronDown, 
  Menu, 
  X,
  CreditCard
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const platforms = [
  { id: "instagram", name: "Instagram", icon: SiInstagram },
  { id: "youtube", name: "YouTube", icon: SiYoutube },
  { id: "tiktok", name: "TikTok", icon: SiTiktok },
  { id: "facebook", name: "Facebook", icon: SiFacebook },
  { id: "twitter", name: "Twitter/X", icon: SiX },
  { id: "telegram", name: "Telegram", icon: SiTelegram },
  { id: "whatsapp", name: "WhatsApp", icon: SiWhatsapp },
];

const pricingData: Record<string, any[]> = {
  instagram: [
    { id: "ig-followers", name: "Followers", price: 1.99, unit: 100 },
    { id: "ig-likes", name: "Likes", price: 0.99, unit: 100 },
    { id: "ig-views", name: "Views", price: 0.49, unit: 100 },
    { id: "ig-story", name: "Story Views", price: 0.79, unit: 100 },
  ],
  youtube: [
    { id: "yt-subs", name: "Subscribers", price: 4.99, unit: 100 },
    { id: "yt-views", name: "Views", price: 0.99, unit: 1000 },
    { id: "yt-likes", name: "Likes", price: 1.49, unit: 100 },
  ],
  tiktok: [
    { id: "tt-followers", name: "Followers", price: 2.49, unit: 100 },
    { id: "tt-likes", name: "Likes", price: 0.89, unit: 100 },
    { id: "tt-views", name: "Views", price: 0.39, unit: 1000 },
  ],
  facebook: [
    { id: "fb-likes", name: "Likes", price: 2.99, unit: 100 },
    { id: "fb-followers", name: "Page Followers", price: 3.49, unit: 100 },
  ],
  twitter: [
    { id: "tw-followers", name: "Followers", price: 3.99, unit: 100 },
    { id: "tw-likes", name: "Likes", price: 1.29, unit: 100 },
  ],
  telegram: [
    { id: "tg-members", name: "Channel Members", price: 2.99, unit: 100 },
    { id: "tg-views", name: "Post Views", price: 0.59, unit: 1000 },
  ],
  whatsapp: [
    { id: "wa-status-views", name: "Status Views", price: 30, unit: 100, currency: "KES" },
    { id: "wa-channel-100", name: "Channel Members 100", price: 20, unit: 100, currency: "KES" },
    { id: "wa-channel-500", name: "Channel Members 500", price: 50, unit: 500, currency: "KES" },
    { id: "wa-channel-1000", name: "Channel Members 1K", price: 90, unit: 1000, currency: "KES" },
    { id: "wa-group-100", name: "Group Members 100", price: 25, unit: 100, currency: "KES" },
    { id: "wa-group-500", name: "Group Members 500", price: 60, unit: 500, currency: "KES" },
    { id: "wa-group-1000", name: "Group Members 1K", price: 100, unit: 1000, currency: "KES" },
    { id: "wa-status-1000", name: "Status Views 1000", price: 150, unit: 1000, currency: "KES" },
  ]
};

const faqs = [
  { q: "Is it safe to buy social media growth?", a: "Yes, our services use real, high-quality accounts and safe delivery methods that comply with platform limits to ensure your account remains 100% secure." },
  { q: "How fast will my order start?", a: "Most orders begin processing within 5-15 minutes of payment. Larger orders are delivered gradually to maintain a natural appearance." },
  { q: "Do you offer refunds if something goes wrong?", a: "Absolutely. We offer a 30-day money-back guarantee if we fail to deliver your order as described." },
  { q: "Will these followers drop over time?", a: "We provide high-retention accounts. In the rare event of a drop, we offer free refills for 30 days." },
  { q: "Do I need to provide my password?", a: "Never. We only need your username or post link to deliver our services. We will never ask for your password." }
];

export default function Home() {
  const [activePlatform, setActivePlatform] = useState("instagram");
  const [selectedService, setSelectedService] = useState<any>(null);
  const [quantity, setQuantity] = useState<number>(100);
  const [url, setUrl] = useState("");
  const [speed, setSpeed] = useState<"standard" | "express" | "ultra">("standard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const isKES = selectedService?.currency === "KES";

  const calculateTotal = () => {
    if (!selectedService) return isKES ? "0" : "0.00";
    let base = (selectedService.price / selectedService.unit) * quantity;
    if (speed === "express") base *= 1.2;
    if (speed === "ultra") base *= 1.5;
    return isKES ? Math.ceil(base).toString() : base.toFixed(2);
  };

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    alert("This is a demo order form.");
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden selection:bg-primary/30">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 text-2xl font-bold tracking-tight">
            <Zap className="text-primary h-8 w-8 fill-primary/20" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">Nova</span>
            <span className="text-primary">Social</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Home</a>
            <a href="#services" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Services</a>
            <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">FAQ</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" className="text-white hover:bg-white/10">Sign In</Button>
            <Button className="bg-primary hover:bg-primary/90 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)]">Get Started</Button>
          </div>

          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-4 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-primary mb-8 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              Live Delivery System Active
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
              Grow Your Social Presence <br/>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Fast & Real</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Premium followers, likes, views and engagement. Trusted by 50,000+ creators, brands, and agencies worldwide.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-white/80">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                Real Accounts
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                Fast Delivery
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" />
                24/7 Support
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Platform Tabs */}
          <div className="flex overflow-x-auto pb-4 mb-8 gap-2 hide-scrollbar snap-x justify-start md:justify-center">
            {platforms.map((platform) => {
              const Icon = platform.icon;
              const isActive = activePlatform === platform.id;
              return (
                <button
                  key={platform.id}
                  onClick={() => {
                    setActivePlatform(platform.id);
                    setSelectedService(null);
                  }}
                  className={`
                    flex items-center gap-3 px-6 py-4 rounded-xl font-medium transition-all duration-300 snap-center whitespace-nowrap
                    ${isActive 
                      ? 'bg-card border-primary/50 text-white shadow-[0_0_20px_rgba(59,130,246,0.15)] border' 
                      : 'bg-card/50 border-border/50 text-muted-foreground hover:bg-card/80 hover:text-white border'
                    }
                  `}
                >
                  <Icon className={`h-6 w-6 ${isActive ? 'text-primary drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]' : ''}`} />
                  {platform.name}
                </button>
              );
            })}
          </div>

          {/* Service Cards & Order Form Layout */}
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Cards Grid */}
            <div className={`grid gap-4 ${selectedService ? 'lg:col-span-2 grid-cols-1 sm:grid-cols-2' : 'lg:col-span-3 grid-cols-1 sm:grid-cols-2 md:grid-cols-3'}`}>
              <AnimatePresence mode="popLayout">
                {pricingData[activePlatform]?.map((service) => {
                  const isSelected = selectedService?.id === service.id;
                  return (
                    <motion.button
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      key={service.id}
                      onClick={() => setSelectedService(service)}
                      className={`
                        text-left p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden group
                        ${isSelected 
                          ? 'bg-card border-primary shadow-[0_0_30px_rgba(59,130,246,0.15)]' 
                          : 'bg-card/40 border-border/50 hover:border-primary/50 hover:bg-card'
                        }
                      `}
                    >
                      {isSelected && (
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
                      )}
                      
                      <div className="flex justify-between items-start mb-4 relative z-10">
                        <div className="p-3 bg-white/5 rounded-xl text-primary">
                          <Zap className="h-6 w-6" />
                        </div>
                        {isSelected && (
                          <span className="flex h-3 w-3 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                          </span>
                        )}
                      </div>
                      
                      <h3 className="text-xl font-bold text-white mb-2 relative z-10">{service.name}</h3>
                      <p className="text-muted-foreground text-sm relative z-10">
                        Starting from <strong className="text-white">{service.currency === "KES" ? `KES ${service.price}` : `$${service.price}`}</strong> per {service.unit}
                      </p>
                      
                      <div className={`mt-6 w-full py-2.5 rounded-lg text-center font-medium transition-colors z-10 relative
                        ${isSelected ? 'bg-primary text-white' : 'bg-white/5 text-white group-hover:bg-primary/20 group-hover:text-primary'}
                      `}>
                        {isSelected ? 'Configure Order' : 'Select Service'}
                      </div>
                    </motion.button>
                  )
                })}
              </AnimatePresence>
            </div>

            {/* Order Form Panel */}
            <AnimatePresence>
              {selectedService && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="lg:col-span-1"
                >
                  <div className="bg-card rounded-2xl border border-primary/30 p-6 shadow-[0_0_40px_rgba(0,0,0,0.5)] sticky top-24">
                    <div className="mb-6 pb-6 border-b border-white/10">
                      <h3 className="text-2xl font-bold text-white mb-2">Configure Order</h3>
                      <p className="text-muted-foreground">{selectedService.name} for {platforms.find(p => p.id === activePlatform)?.name}</p>
                    </div>

                    <form onSubmit={handleOrder} className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">Target URL / Username</label>
                        <Input 
                          required
                          value={url}
                          onChange={e => setUrl(e.target.value)}
                          placeholder="https://..."
                          className="bg-background/50 border-border/50 focus:border-primary focus:ring-1 focus:ring-primary h-12"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">Quantity ({selectedService.unit}s)</label>
                        <div className="grid grid-cols-3 gap-2 mb-3">
                          {[100, 500, 1000, 5000, 10000].map(q => (
                            <button
                              key={q}
                              type="button"
                              onClick={() => setQuantity(q)}
                              className={`py-2 rounded-lg text-sm font-medium transition-colors border
                                ${quantity === q ? 'bg-primary/20 border-primary text-primary' : 'bg-background/50 border-border/50 text-muted-foreground hover:border-primary/50'}
                              `}
                            >
                              {q}
                            </button>
                          ))}
                        </div>
                        <Input 
                          type="number" 
                          min={selectedService.unit} 
                          step={selectedService.unit}
                          value={quantity}
                          onChange={e => setQuantity(parseInt(e.target.value) || 0)}
                          className="bg-background/50 border-border/50 h-12"
                          placeholder="Custom quantity..."
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">Delivery Speed</label>
                        <div className="space-y-2">
                          <label className={`flex items-center p-3 rounded-lg border cursor-pointer transition-colors ${speed === 'standard' ? 'border-primary bg-primary/10' : 'border-border/50 bg-background/50'}`}>
                            <input type="radio" name="speed" value="standard" checked={speed === 'standard'} onChange={() => setSpeed("standard")} className="hidden" />
                            <Clock className={`h-5 w-5 mr-3 ${speed === 'standard' ? 'text-primary' : 'text-muted-foreground'}`} />
                            <div className="flex-1">
                              <div className="text-sm font-medium text-white">Standard Delivery</div>
                              <div className="text-xs text-muted-foreground">Natural speed, free</div>
                            </div>
                          </label>
                          <label className={`flex items-center p-3 rounded-lg border cursor-pointer transition-colors ${speed === 'express' ? 'border-primary bg-primary/10' : 'border-border/50 bg-background/50'}`}>
                            <input type="radio" name="speed" value="express" checked={speed === 'express'} onChange={() => setSpeed("express")} className="hidden" />
                            <Zap className={`h-5 w-5 mr-3 ${speed === 'express' ? 'text-primary' : 'text-muted-foreground'}`} />
                            <div className="flex-1">
                              <div className="text-sm font-medium text-white">Express (+20%)</div>
                              <div className="text-xs text-muted-foreground">Prioritized delivery</div>
                            </div>
                          </label>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/10">
                        <div className="flex justify-between items-end mb-4">
                          <span className="text-muted-foreground">Total Price</span>
                          <span className="text-3xl font-bold text-white">
                            {isKES ? `KES ${calculateTotal()}` : `$${calculateTotal()}`}
                          </span>
                        </div>

                        {/* M-PESA Payment Instructions */}
                        <div className="rounded-xl border border-green-500/40 bg-green-500/10 p-4 mb-4">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="h-6 w-6 rounded-full bg-green-500 flex items-center justify-center text-xs font-bold text-white">M</div>
                            <span className="font-bold text-green-400 text-sm">Pay via M-PESA</span>
                          </div>
                          <p className="text-xs text-green-300/80 leading-relaxed mb-1">
                            Send payment to: <strong className="text-green-300">0743 710 474</strong>
                          </p>
                          <p className="text-xs text-muted-foreground">After payment, paste your M-PESA transaction code in the URL field above and tap Place Order.</p>
                        </div>

                        <Button type="submit" className="w-full h-14 text-lg font-bold bg-gradient-to-r from-primary to-secondary hover:opacity-90 shadow-[0_0_20px_rgba(59,130,246,0.4)] border-0">
                          Place Order <Zap className="ml-2 h-5 w-5" />
                        </Button>
                        <p className="text-center text-xs text-muted-foreground mt-4 flex items-center justify-center gap-1">
                          <ShieldCheck className="h-3 w-3" /> Secure & Confidential
                        </p>
                      </div>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-card/30 border-y border-white/5 relative">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Creators Choose Us</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">We don't just deliver numbers. We deliver high-quality engagement that helps trigger algorithms organically.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Star, title: "Real & Active", desc: "High-quality profiles with real pictures and posts. No obvious bots." },
              { icon: Zap, title: "Instant Start", desc: "Automated systems begin processing your order the second payment clears." },
              { icon: CreditCard, title: "Money-Back", desc: "Full refund if we fail to deliver. No questions asked." },
              { icon: ShieldCheck, title: "100% Secure", desc: "No passwords required. Anonymous delivery methods." }
            ].map((feature, i) => (
              <div key={i} className="bg-card p-8 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors group">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{feature.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-muted-foreground text-lg">Don't just take our word for it.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Alex M.", role: "Content Creator", text: "NovaSocial completely changed my trajectory. The followers look authentic and the delivery was blazing fast.", stars: 5, platform: "Instagram" },
              { name: "Sarah J.", role: "Agency Owner", text: "As an agency, we need reliable growth for our clients. NovaSocial has been our secret weapon for the past year.", stars: 5, platform: "YouTube" },
              { name: "David K.", role: "E-commerce Brand", text: "The engagement we bought translated to real social proof, which helped boost our actual sales. Highly recommended.", stars: 5, platform: "TikTok" }
            ].map((review, i) => (
              <div key={i} className="bg-card/50 p-8 rounded-2xl border border-white/5 relative">
                <div className="flex text-primary mb-4">
                  {[...Array(review.stars)].map((_, i) => <Star key={i} className="h-5 w-5 fill-primary" />)}
                </div>
                <p className="text-white/80 italic mb-6">"{review.text}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-white">{review.name}</h4>
                    <p className="text-sm text-muted-foreground">{review.role}</p>
                  </div>
                  <div className="text-xs font-medium px-3 py-1 bg-white/5 rounded-full text-white/60">
                    {review.platform}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-4 max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground text-lg">Everything you need to know about our services.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-card border border-white/5 rounded-2xl overflow-hidden transition-all duration-300">
              <button 
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
              >
                <span className="font-semibold text-white text-lg">{faq.q}</span>
                <ChevronDown className={`h-5 w-5 text-muted-foreground transition-transform duration-300 ${openFaq === i ? 'rotate-180 text-primary' : ''}`} />
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6 text-muted-foreground leading-relaxed"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-card pt-16 pb-8 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 text-2xl font-bold tracking-tight mb-4">
              <Zap className="text-primary h-6 w-6" />
              <span className="text-white">Nova<span className="text-primary">Social</span></span>
            </div>
            <p className="text-muted-foreground max-w-sm mb-6">
              The premium social media growth partner for creators, agencies, and brands who demand quality and speed.
            </p>
            <div className="flex gap-4 text-muted-foreground">
              <a href="https://www.facebook.com/hamsogwiji02" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" title="Facebook: hamsogwiji02"><SiFacebook className="h-5 w-5" /></a>
              <a href="https://www.instagram.com/hamsogwiji" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" title="Instagram: @hamsogwiji"><SiInstagram className="h-5 w-5" /></a>
              <a href="https://www.tiktok.com/@Hamsogwiji" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" title="TikTok: @Hamsogwiji"><SiTiktok className="h-5 w-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Instagram Growth</a></li>
              <li><a href="#" className="hover:text-white transition-colors">YouTube Marketing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">TikTok Views & Likes</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Twitter Engagement</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Support</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Refund Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-6xl mx-auto pt-8 border-t border-white/5 text-center text-sm text-muted-foreground/60 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} NovaSocial by Hamsogwiji. All rights reserved.</p>
          <div className="flex gap-6 items-center">
            <span className="flex items-center gap-1"><ShieldCheck className="h-4 w-4" /> SSL Encrypted</span>
            <span className="flex items-center gap-1 text-green-400/70">
              <div className="h-3 w-3 rounded-full bg-green-500 flex items-center justify-center text-[8px] font-bold text-white">M</div>
              M-PESA Accepted
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
