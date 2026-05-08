/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  ArrowRight, 
  Star, 
  CheckCircle2, 
  Smile, 
  Calendar, 
  ArrowUpRight, 
  Stethoscope as Dentistry,
  Activity as Surgical,
  Sparkles as Cleaning,
  Wind as Spa,
  Phone,
  MessageSquare,
  Instagram,
  Facebook,
  Play,
  MapPin,
  Clock,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Screen = 'home' | 'clinic' | 'treatments' | 'booking' | 'contact';

// --- Shared Components ---

const Nav = ({ currentScreen, setScreen }: { currentScreen: Screen, setScreen: (s: Screen) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string, value: Screen }[] = [
    { label: 'Treatments', value: 'treatments' },
    { label: 'Specialists', value: 'contact' }, // Just mapping to contact for now as per simple demo
    { label: 'The Clinic', value: 'clinic' },
    { label: 'Experience', value: 'home' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-surface/80 backdrop-blur-xl border-b border-black/5 shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <button onClick={() => setScreen('home')} className="font-display text-2xl tracking-[0.2em] text-primary font-semibold hover:opacity-80 transition-opacity">
          DataZync
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setScreen(item.value)}
              className={`font-sans text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:text-primary ${currentScreen === item.value ? 'text-primary border-b-2 border-primary pb-1' : 'text-secondary/70'}`}
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => setScreen('booking')}
            className="bg-primary text-white font-sans text-xs font-bold uppercase tracking-widest px-8 py-3.5 rounded-full hover:bg-secondary transition-all shadow-lg active:scale-95"
          >
            Book Appointment
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-surface border-b border-black/5 p-8 flex flex-col gap-6 md:hidden shadow-xl"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => { setScreen(item.value); setMobileMenuOpen(false); }}
                className="font-sans text-sm font-bold uppercase tracking-widest text-secondary text-left"
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => { setScreen('booking'); setMobileMenuOpen(false); }}
              className="bg-primary text-white font-sans text-sm font-bold uppercase tracking-widest py-4 rounded-xl text-center"
            >
              Book Appointment
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = ({ setScreen }: { setScreen: (s: Screen) => void }) => (
  <footer className="bg-surface-container py-24 border-t border-black/5">
    <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center">
      <button onClick={() => setScreen('home')} className="font-display text-2xl tracking-[0.2em] text-primary font-semibold mb-10">
        DataZync
      </button>
      <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 mb-12">
        <a href="#" className="font-sans text-sm text-secondary/60 hover:text-primary transition-colors underline-offset-4 hover:underline">Privacy Policy</a>
        <a href="#" className="font-sans text-sm text-secondary/60 hover:text-primary transition-colors underline-offset-4 hover:underline">Terms of Service</a>
        <a href="#" className="font-sans text-sm text-secondary/60 hover:text-primary transition-colors underline-offset-4 hover:underline">Patient Rights</a>
        <a href="#" className="font-sans text-sm text-secondary/60 hover:text-primary transition-colors underline-offset-4 hover:underline">Cookie Settings</a>
      </div>
      <p className="font-sans text-xs text-secondary/40">© {new Date().getFullYear()} DataZync Clinic. All rights reserved.</p>
    </div>
  </footer>
);

// --- Screen Components ---

const HomeScreen = ({ setScreen }: { setScreen: (s: Screen) => void }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
    {/* Hero Section */}
    <section className="relative min-h-screen flex items-center pt-24 pb-32">
      <div className="absolute inset-0 z-0 overflow-hidden px-4 md:px-12 py-6">
        <div className="w-full h-full rounded-[2.5rem] md:rounded-[4rem] relative overflow-hidden">
          <img 
            alt="DataZync Hero"
            className="w-full h-full object-cover opacity-90 scale-105"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3s99vp2SXEatYUVBoDBB3OaUgtNYil8v8OjkJI152QifJYi4rj6UbQ8GO5dtt6aWFv82Zk8h1BEkB7Z-mb0SZk-DErRzvPH1om9AJ3W9ejtiLLpcq4vjt9SKE8M93c9Fvkv1W1gLRQe4RHqniItgSd6Gzyz5wdUZ6Swf4ixL_u4VqXJhXQLwfJ1dcdzYDnCA-PMSSs_X7_3y0dJZiO9fH37bSY4VjLhTPX_1j-hY6nqzOd7NBSpamBQM-HWWHn8cbAf-YZs14neU" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface/90 via-surface/60 to-transparent"></div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 items-center">
        <div className="max-w-2xl">
          <motion.div 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-white/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/40 mb-8"
          >
            <Star size={14} className="text-primary fill-primary" />
            <span className="font-sans font-bold text-[10px] uppercase tracking-widest text-secondary">Premium Dental Care</span>
          </motion.div>

          <motion.h1 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ delay: 0.3 }}
            className="font-display text-5xl md:text-7xl text-on-background leading-[1.05] tracking-tight mb-8"
          >
            Creating Beautiful <br /> Smiles with Advanced <br /> Dental Care
          </motion.h1>

          <motion.p 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ delay: 0.4 }}
            className="font-sans text-lg md:text-xl text-secondary/80 leading-relaxed mb-10 max-w-lg"
          >
            Experience world-class dentistry in a serene, luxurious environment. Our expert team combines clinical precision with personalized comfort.
          </motion.p>

          <motion.div 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <button 
              onClick={() => setScreen('booking')}
              className="bg-primary text-white font-sans font-bold text-xs uppercase tracking-widest px-10 py-5 rounded-full hover:bg-secondary transition-all shadow-xl flex items-center gap-3 active:scale-95"
            >
              Book Appointment <ArrowRight size={16} />
            </button>
            <button 
              onClick={() => setScreen('treatments')}
              className="glass-panel px-10 py-5 rounded-full font-sans font-bold text-xs uppercase tracking-widest text-primary hover:bg-white/80"
            >
              View Treatments
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.6 }}
            className="flex gap-12 mt-16"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-on-background leading-none">15+</p>
                <p className="font-sans text-[10px] font-bold uppercase tracking-widest text-secondary/60">Years Experience</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Smile size={24} />
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-on-background leading-none">10k+</p>
                <p className="font-sans text-[10px] font-bold uppercase tracking-widest text-secondary/60">Happy Smiles</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Consult Card */}
        <motion.div 
          initial={{ x: 40, opacity: 0 }} 
          animate={{ x: 0, opacity: 1 }} 
          transition={{ delay: 0.7, type: 'spring' }}
          className="hidden lg:block glass-card rounded-3xl p-8 max-w-sm ml-auto ambient-shadow"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-xl font-semibold text-primary">Quick Consult</h3>
            <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
              <Calendar size={18} />
            </div>
          </div>
          <p className="font-sans text-sm text-secondary/70 leading-relaxed mb-8">
            Schedule a brief complimentary consultation with our specialists to discuss your smile goals.
          </p>
          <div className="space-y-3">
            <button onClick={() => setScreen('booking')} className="w-full flex items-center justify-between p-4 rounded-2xl bg-surface border border-black/5 hover:border-primary transition-all group">
              <span className="font-sans font-bold text-[10px] uppercase tracking-widest text-secondary">Today, 2:00 PM</span>
              <div className="w-2 h-2 rounded-full bg-primary group-hover:scale-125 transition-transform" />
            </button>
            <button onClick={() => setScreen('booking')} className="w-full flex items-center justify-between p-4 rounded-2xl bg-surface border border-black/5 hover:border-primary transition-all group">
              <span className="font-sans font-bold text-[10px] uppercase tracking-widest text-secondary">Tomorrow, 10:30 AM</span>
              <div className="w-2 h-2 rounded-full bg-black/10 group-hover:bg-primary transition-colors" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Environment Gallery */}
    <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
        <div>
          <span className="font-sans font-bold text-[10px] uppercase tracking-widest text-primary mb-4 block">Our Environment</span>
          <h2 className="font-display text-4xl md:text-5xl text-on-background tracking-tight">A Space Designed for Calm</h2>
        </div>
        <div className="flex gap-4">
          <button className="w-14 h-14 rounded-full border border-black/10 flex items-center justify-center text-secondary hover:bg-black/5 transition-colors"><X className="rotate-45" size={20} /></button>
          <button className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center transition-transform active:scale-95 shadow-lg"><ArrowRight size={20} /></button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {[
           { title: 'Clinic Interiors', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsmfJKTf0gfnycgkTFYQkFGICcD3dUM4SnQWoLgwP07NcTiV-GvYvmnPhcTajm5vB_vVT9TQTtPN9YJ9QdtnEY-qW2X-1gqCZfR2V7TtygsfrJObdGF0fV5P_eooe9aB6uXQb-FomjBV17jxGOG6utt4gbhmOTPHC1_Xz43BF-S_tb_BASf90btr57eSYt3ECn5xUWK_tjSII2vaH-BL2Pc86BsNQNkzJViviMvdgFhtbeCrA5W7Z2HUAF1jgOxAjiG8Cx-VEn33M', offset: 'mt-0' },
           { title: 'Cosmetic', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBh0Qgl0gJKbtp-QMFl4feP0UZGBCRXcs84JGBNhwE8LyH0ChxdG-fRPdfwGO08-svp_Voi3BUbMymnenzwqPqQ_CequYmsmsLOMGYG0RXBdmxTcKr1cSzse-2vLONm0jz73f9B4GouU9yEjMYc4hHE3s-uyneXxSAGghOhsz8s2HJDb6gA0RZDd6ww_KX5wct0bc14kYZis2OLzwcdAQd3Qs28pwpGGeDZxa0gX_WhRIe9ts2PzZ9NT6Fb5vQn-9uIy9n--xLdGJI', offset: 'md:-mt-12' },
           { title: 'Kids Care', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2xHl56z-QmH8tsL5s9bUuScJxltNhrUs4T-amQu0Juuf-mYVz2oxR_eJT7UOpJ2rYlJufijHu7tgen5vF0fKJpATzWK8SVIeXfrCETobTs9Vrp31RYDKEYgQD6vDDhwN7rHEOMwA7iTlmvc0RtndTRS7w34LXw4XfQ1VCz4qfFbUnWrgacy21HWU3j1FFpEIQhCTTBUAU-fv8Meh9FEpiUiD7YlpWHOlBd8LwHanIavnkQKUJmeMIcqO6-fx_DAxPaKd40Jn9qGA', offset: 'mt-0' },
           { title: 'Patients', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAblSXk9iYvqclZ9ki70enUzzkWoTxW1_h8CPYu7CFIKWGbfElXmVFEiKs8RYpk6h5AL370BACphEONQIDrkpPIrD9VXQq8ge1RS-J7c9nULrdR4_ojny9XHrF5UkLB9ueY_4-xyjLeC7uR64SQcOKUG_jToFkjUNSlla6Irb0z6YCmExWAZNNo8r6_BfFXZTunFBLXkxwgCCgB6xkqlJwy41OeP449QoDgpYd4-RHyXAodr3_1OvJHGm7wzapGdLZbcU9KqNZMU44', offset: 'md:mt-12' }
         ].map((item, i) => (
           <motion.div 
             key={i}
             initial={{ y: 30, opacity: 0 }}
             whileInView={{ y: 0, opacity: 1 }}
             viewport={{ once: true }}
             transition={{ delay: i * 0.1 }}
             className={`group relative h-[450px] rounded-[2.5rem] overflow-hidden cursor-pointer ${item.offset}`}
           >
             <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
             <div className="absolute bottom-6 left-6 right-6">
               <div className="glass-card flex items-center justify-between p-5 rounded-2xl md:translate-y-4 md:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                 <span className="font-display font-semibold text-secondary">{item.title}</span>
                 <ArrowUpRight size={20} className="text-primary" />
               </div>
             </div>
           </motion.div>
         ))}
      </div>
    </section>

    {/* Excellence Bento */}
    <section className="bg-surface-container-low py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="font-display text-4xl md:text-5xl text-on-background tracking-tight mb-6">Excellence in Every Detail</h2>
          <p className="font-sans text-lg text-secondary/70">Our comprehensive suite of treatments utilizes cutting-edge technology to ensure pristine results and absolute comfort.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          <div className="md:col-span-2 glass-panel gold-accent rounded-[2.5rem] p-10 flex flex-col justify-between hover:scale-[1.02] active:scale-100">
             <div className="flex justify-between items-start">
               <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-primary">
                 <Dentistry size={32} />
               </div>
               <span className="font-sans font-bold text-[10px] uppercase tracking-widest px-4 py-2 bg-black/5 rounded-full text-secondary">Signature Care</span>
             </div>
             <div>
               <h3 className="font-display text-2xl font-bold text-on-background mb-3">Aesthetic Restorations</h3>
               <p className="font-sans text-secondary/70">Porcelain veneers and invisible alignments tailored to harmonize with your facial structure.</p>
             </div>
          </div>

          <div className="glass-panel rounded-[2.5rem] p-10 flex flex-col justify-between hover:scale-[1.02] group">
            <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-secondary group-hover:text-primary transition-colors">
              <Surgical size={32} />
            </div>
            <div>
               <h3 className="font-display text-xl font-bold text-on-background mb-2">Implantology</h3>
               <p className="font-sans text-sm text-secondary/70">Permanent, natural-looking tooth replacement services.</p>
            </div>
          </div>

          <div className="glass-panel rounded-[2.5rem] p-10 flex flex-col justify-between hover:scale-[1.02] group">
            <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-secondary group-hover:text-primary transition-colors">
              <Cleaning size={32} />
            </div>
            <div>
               <h3 className="font-display text-xl font-bold text-on-background mb-2">Prophylaxis</h3>
               <p className="font-sans text-sm text-secondary/70">Advanced deep cleaning and precision preventive care.</p>
            </div>
          </div>

          <div className="md:col-span-2 glass-panel rounded-[2.5rem] p-10 flex flex-col justify-between bg-gradient-to-br from-white/40 to-primary/5 hover:scale-[1.02]">
            <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-primary">
              <Spa size={32} />
            </div>
            <div>
               <h3 className="font-display text-2xl font-bold text-on-background mb-3">Sedation & Comfort</h3>
               <p className="font-sans text-secondary/70">Anxiety-free dentistry with various sedation options in a spa-like setting, ensuring a completely relaxed experience.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </motion.div>
);

const ClinicScreen = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="pt-32">
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 flex flex-col lg:flex-row items-center gap-20">
      <div className="w-full lg:w-1/2">
        <motion.h1 
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          className="font-display text-5xl md:text-7xl text-on-background tracking-tight mb-8"
        >
          Redefining the <br /> <span className="text-primary">Dental Experience</span>
        </motion.h1>
        <motion.p 
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
          className="font-sans text-lg md:text-xl text-secondary/70 leading-relaxed mb-10 max-w-lg"
        >
          Founded on the principles of precision medicine and luxury hospitality, DataZync transforms clinical necessity into a restorative retreat.
        </motion.p>
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
           <button className="bg-primary text-white font-sans font-bold text-xs uppercase tracking-widest px-10 py-5 rounded-full hover:bg-secondary transition-all shadow-xl">
             Our Philosophy
           </button>
        </motion.div>
      </div>
      <div className="w-full lg:w-1/2 relative">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.4 }}
          className="aspect-[4/3] rounded-[3rem] overflow-hidden glass-panel ambient-shadow relative z-10"
        >
           <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_XRdSjBqa1KrrqUDs1hcmKqhOAaSD6trfLSIOBaANtenkxZ-Chs2UMbgrReCqjsbf9BoaV3jejzETRX1pvd7mjUurWDX0Z-7rCue3GnGMSIdPQKdWk1M3I3PsS0UJD0s2VDiSrA9TLwEHuDiMq0EBw0OeAB_3HK8oKVlqYb13iTfC3a8w7CwP6VJKhalwqGs8SO3vC0NJ0ozqRgIz7MLzlegkyOVjeXNREKa47_crEGSDEMsuExGKjafjgjmCL209Z_o_PG-ObB4" alt="Clinic Interior" className="w-full h-full object-cover" />
        </motion.div>
        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/10 rounded-full blur-[100px] z-0" />
      </div>
    </section>

    <section className="bg-surface-container-low py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
           {[
             { label: 'Years Excellence', val: '15+' },
             { label: 'Smiles Transformed', val: '10k' },
             { label: 'Global Specialists', val: '12' },
             { label: 'Industry Awards', val: '25' }
           ].map((stat, i) => (
             <div key={i} className="glass-panel rounded-3xl p-10 text-center hover:translate-y-[-5px] transition-transform">
               <span className="font-display text-4xl md:text-5xl text-primary font-bold block mb-4">{stat.val}</span>
               <span className="font-sans font-bold text-[10px] uppercase tracking-widest text-secondary/60">{stat.label}</span>
             </div>
           ))}
        </div>
      </div>
    </section>

    <section className="max-w-7xl mx-auto px-6 md:px-12 py-32 flex flex-col-reverse lg:flex-row items-center gap-20">
      <div className="w-full lg:w-1/2 aspect-[3/4] rounded-[3rem] overflow-hidden glass-panel ambient-shadow">
        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8wwfY-JJT-9pQOp-cprEQIhqYmo64idNz_drszXI_toeQPlLqVSIQRJpU_2DhplMfVZLNXtzjRNfaEWt271eRNMm48f-mdSkTQ5nrL5p7oeT1cutZ1s8ZgshnH3h7h3QAzcUzmfIKOM1VYncqS_hVaEGEtybuQnnFv7g3vZyq9daOZxDEh-0Ed42M2y2iorgVfahVVyqqnX0OFIU7cVyZCdYmpWKApLskyCY0v_RaTd0aTFtxgACGZHGg2zT_uCReSLe9Rns8wiM" alt="Dr. Rostova" className="w-full h-full object-cover" />
      </div>
      <div className="w-full lg:w-1/2 flex flex-col gap-8">
        <h2 className="font-display text-4xl md:text-5xl text-on-background tracking-tight">The Visionary Behind <br /> the Smile</h2>
        <h3 className="font-display text-2xl text-primary font-semibold">Dr. Elena Rostova, Founder & Chief Surgeon</h3>
        <p className="font-sans text-xl italic text-secondary leading-relaxed">
          "I wanted to create a space where clinical excellence met profound empathy. A place where anxiety dissolves the moment you walk through the door, replaced by a sense of calm assurance and aesthetic possibility."
        </p>
        <p className="font-sans text-lg text-secondary/70 leading-relaxed">
          With over two decades of international experience in reconstructive and cosmetic dentistry, Dr. Rostova established DataZync to bridge the gap between advanced medical science and human-centric care.
        </p>
      </div>
    </section>
  </motion.div>
);

const TreatmentsScreen = ({ setScreen }: { setScreen: (s: Screen) => void }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="pt-32">
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-center">
      <h1 className="font-display text-5xl md:text-7xl text-primary tracking-tight mb-8">Premium Dental Services</h1>
      <p className="font-sans text-xl text-secondary/70 max-w-2xl mx-auto leading-relaxed">
        Experience the pinnacle of clinical precision and luxurious comfort. Our bespoke treatments are designed to elevate your oral health and aesthetics.
      </p>
    </section>

    <section className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pb-32">
       {[
         { title: 'Cosmetic Dentistry', desc: 'Bespoke aesthetic enhancements tailored to harmonize with your natural facial features.', icon: Dentistry, gold: true },
         { title: 'Teeth Whitening', desc: 'Advanced laser-activated whitening protocols for immediate, brilliant results.', icon: Cleaning, gold: false },
         { title: 'Dental Implants', desc: 'State-of-the-art restorative solutions utilizing premium bio-compatible materials.', icon: Surgical, gold: true },
         { title: 'Smile Designing', desc: 'Comprehensive digital smile architecture, meticulously planned for optimal symmetry.', icon: Smile, gold: true },
         { title: 'Root Canal', desc: 'Microscope-assisted endodontic therapy ensuring precision, comfort, and preservation.', icon: Surgical, gold: false },
         { title: 'Orthodontics', desc: 'Discreet alignment solutions including clear aligners and lingual braces for all ages.', icon: Dentistry, gold: false },
         { title: 'Kids Dentistry', desc: 'Gentle, anxiety-free pediatric care in a supportive and engaging environment.', icon: Smile, gold: false },
         { title: 'Oral Surgery', desc: 'Advanced surgical interventions performed in our pristine, fully equipped suites.', icon: Surgical, gold: false }
       ].map((service, i) => (
         <div key={i} className={`glass-panel p-8 rounded-[2.5rem] flex flex-col h-full hover:shadow-xl hover:-translate-y-2 group ${service.gold ? 'gold-accent' : ''}`}>
           <div className={`w-14 h-14 rounded-full bg-surface-container flex items-center justify-center mb-8 ${service.gold ? 'text-[#D4AF37]' : 'text-primary'}`}>
             <service.icon size={28} />
           </div>
           <h3 className="font-display text-xl font-bold text-primary mb-4">{service.title}</h3>
           <p className="font-sans text-sm text-secondary/70 flex-grow mb-8">{service.desc}</p>
           <button onClick={() => setScreen('booking')} className="font-sans font-bold text-[10px] uppercase tracking-widest text-primary flex items-center gap-2 group-hover:gap-4 transition-all">
             Explore Treatment <ArrowRight size={14} />
           </button>
         </div>
       ))}
    </section>

    <section className="max-w-7xl mx-auto px-6 md:px-12 pb-32">
       <div className="glass-panel gold-accent rounded-[3rem] p-12 md:p-20 flex flex-col lg:flex-row items-center justify-between gap-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12" />
          <div className="max-w-2xl relative z-10">
            <h2 className="font-display text-4xl md:text-5xl text-primary tracking-tight mb-6">Begin Your Journey to <br /> a Flawless Smile</h2>
            <p className="font-sans text-lg text-secondary/70">Schedule a private consultation with our specialists to design a personalized treatment plan tailored to your aesthetic and clinical needs.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 relative z-10 w-full lg:w-auto">
            <button onClick={() => setScreen('booking')} className="bg-primary text-white font-sans font-bold text-xs uppercase tracking-widest px-10 py-5 rounded-full hover:bg-secondary transition-all shadow-xl whitespace-nowrap">
              Request Consultation
            </button>
            <button onClick={() => setScreen('booking')} className="glass-panel bg-white/40 border-black/5 text-primary font-sans font-bold text-xs uppercase tracking-widest px-10 py-5 rounded-full hover:bg-white/60 transition-all whitespace-nowrap">
              View Pricing Guide
            </button>
          </div>
       </div>
    </section>
  </motion.div>
);

const BookingScreen = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="min-h-screen py-32 flex items-center justify-center px-6">
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/5 blur-[120px] rounded-full" />
    </div>

    <div className="w-full max-w-5xl glass-panel rounded-[2rem] overflow-hidden grid grid-cols-1 lg:grid-cols-12 ambient-shadow relative z-10">
      <div className="lg:col-span-5 p-12 lg:p-16 flex flex-col justify-between bg-surface-container/30 border-r border-black/5 relative overflow-hidden hidden lg:flex">
         <div className="absolute inset-0 opacity-10 grayscale scale-110 pointer-events-none">
           <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAExfsQfmxbresySK4x_LZym4GLNB_Wh71QODou8Zbj0sxzkE8ks-C1-4IKJBk8NjGrrmrW9a7YoUjNivpNsOnuLeKTMaE6mLNk-HwzzwtXVwETjYzg-T4cAADOHiWnfysMz5EldcpbZK5hSZOE0GKl4E3awU0wzJ3xIfN_s1s4p5UB1-8Km0IwiEP2Qy_VJR691H2xm6ByO9fI2jxSumrs8zw9vTh9IhsXGtPLtWRf0YHD85qdSDUsd29l93TDj8AkfffBCQRIcWg" alt="Abstract Pattern" className="w-full h-full object-cover" />
         </div>
         <div className="relative z-10">
           <h1 className="font-display text-4xl text-primary font-bold tracking-tight mb-8">Experience <br /> Unparalleled Care.</h1>
           <p className="font-sans text-secondary/70 leading-relaxed max-w-xs">Schedule your exclusive consultation at DataZync. Our concierges will curate an appointment tailored to you.</p>
         </div>
         <div className="space-y-10 relative z-10 pt-20">
            <div className="flex items-center gap-5">
              <ShieldCheck size={24} className="text-primary/50" />
              <div>
                <p className="font-sans font-bold text-[10px] uppercase tracking-widest text-primary">Premium Service</p>
                <p className="font-sans text-sm text-secondary/60">Dedicated care from renowned specialists.</p>
              </div>
            </div>
            <div className="flex items-center gap-5">
              <Clock size={24} className="text-primary/50" />
              <div>
                <p className="font-sans font-bold text-[10px] uppercase tracking-widest text-primary">Flexible Scheduling</p>
                <p className="font-sans text-sm text-secondary/60">Morning, afternoon, or evening availability.</p>
              </div>
            </div>
         </div>
      </div>

      <div className="lg:col-span-7 p-10 md:p-16">
         <div className="mb-12 lg:hidden">
           <h2 className="font-display text-3xl text-primary font-bold">Book Consultation</h2>
           <p className="font-sans text-secondary/70 mt-2">Reserve your exclusive appointment.</p>
         </div>

         <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="md:col-span-2">
                 <label className="block font-sans font-bold text-[10px] uppercase tracking-widest text-secondary/60 mb-2">Full Name</label>
                 <input type="text" placeholder="Jane Doe" className="w-full bg-black/5 border border-black/5 rounded-xl px-6 py-4 outline-none focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all text-secondary" />
               </div>
               <div>
                 <label className="block font-sans font-bold text-[10px] uppercase tracking-widest text-secondary/60 mb-2">Phone</label>
                 <input type="tel" placeholder="+1 (555) 000-0000" className="w-full bg-black/5 border border-black/5 rounded-xl px-6 py-4 outline-none focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all text-secondary" />
               </div>
               <div>
                 <label className="block font-sans font-bold text-[10px] uppercase tracking-widest text-secondary/60 mb-2">Email Address</label>
                 <input type="email" placeholder="jane@example.com" className="w-full bg-black/5 border border-black/5 rounded-xl px-6 py-4 outline-none focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all text-secondary" />
               </div>
            </div>

            <div className="h-[1px] w-full bg-black/5" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div>
                 <label className="block font-sans font-bold text-[10px] uppercase tracking-widest text-secondary/60 mb-2">Preferred Date</label>
                 <input type="date" className="w-full bg-black/5 border border-black/5 rounded-xl px-6 py-4 outline-none focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all text-secondary" />
               </div>
               <div>
                 <label className="block font-sans font-bold text-[10px] uppercase tracking-widest text-secondary/60 mb-2">Time Slot</label>
                 <select className="w-full bg-black/5 border border-black/5 rounded-xl px-6 py-4 outline-none focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all text-secondary appearance-none">
                    <option>Select slot...</option>
                    <option>Morning (9 AM - 12 PM)</option>
                    <option>Afternoon (1 PM - 4 PM)</option>
                    <option>Evening (5 PM - 8 PM)</option>
                 </select>
               </div>
            </div>

            <div>
               <label className="block font-sans font-bold text-[10px] uppercase tracking-widest text-secondary/60 mb-2">Special Requests (Optional)</label>
               <textarea rows={3} placeholder="Any specific concerns or requests..." className="w-full bg-black/5 border border-black/5 rounded-xl px-6 py-4 outline-none focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all text-secondary resize-none" />
            </div>

            <div className="pt-4">
               <button type="button" className="w-full bg-primary text-white font-display text-xl py-6 rounded-2xl shadow-xl hover:bg-secondary transition-all flex items-center justify-center gap-3 active:scale-95">
                 Confirm Request <ArrowRight size={24} />
               </button>
               <p className="text-center font-sans text-[10px] font-bold uppercase tracking-widest text-secondary/40 mt-6">Secured via end-to-end encryption.</p>
            </div>
         </form>
      </div>
    </div>
  </motion.div>
);

const ContactScreen = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="pt-32">
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-center">
       <span className="font-sans font-bold text-[10px] uppercase tracking-[0.2em] text-primary mb-4 block">Get in Touch</span>
       <h1 className="font-display text-5xl md:text-7xl text-on-background tracking-tight mb-8">We look forward to <br /> welcoming you.</h1>
       <p className="font-sans text-xl text-secondary/70 max-w-2xl mx-auto leading-relaxed">
          Experience unparalleled dental care in a serene environment. Reach out to schedule your consultation or inquire about our services.
       </p>
    </section>

    <section className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 pb-32">
       <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="glass-panel gold-accent rounded-[2.5rem] p-10 relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-8 opacity-[0.03] scale-150 rotate-12 transition-transform duration-1000 group-hover:scale-[1.7] group-hover:rotate-6">
                <Dentistry size={120} />
             </div>
             <div className="flex items-center gap-4 mb-6">
               <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37]">
                 <Surgical size={24} />
               </div>
               <h3 className="font-display text-2xl font-bold text-on-background">Emergency Care</h3>
             </div>
             <p className="font-sans text-secondary/70 mb-10 leading-relaxed">Immediate attention for severe dental pain, trauma, or urgent aesthetic concerns.</p>
             <button className="w-full bg-[#ffdad6] text-[#ba1a1a] font-sans font-bold text-xs uppercase tracking-widest py-5 rounded-full flex items-center justify-center gap-3 hover:bg-[#ba1a1a] hover:text-white transition-all">
               <Phone size={18} /> Call Emergency Line
             </button>
          </div>

          <div className="flex flex-col gap-10 pl-6 border-l border-black/5 py-4">
             <div>
               <p className="font-sans font-bold text-[10px] uppercase tracking-widest text-secondary/60 mb-2">Clinic Address</p>
               <p className="font-sans text-lg text-on-background">1200 Premium Avenue, Suite 400 <br /> Beverly Hills, CA 90210</p>
             </div>
             <div>
               <p className="font-sans font-bold text-[10px] uppercase tracking-widest text-secondary/60 mb-2">General Inquiries</p>
               <p className="font-sans text-lg text-on-background">+1 (555) 123-4567</p>
             </div>
             <div>
               <p className="font-sans font-bold text-[10px] uppercase tracking-widest text-secondary/60 mb-2">Email</p>
               <p className="font-sans text-lg text-on-background">concierge@datasync.com</p>
             </div>
          </div>

          <div className="flex items-center gap-4 mt-4">
             <button className="bg-surface-container-low border border-black/5 p-6 rounded-2xl flex items-center gap-4 hover:bg-white transition-all active:scale-95 group">
                <MessageSquare size={24} className="text-primary group-hover:scale-110 transition-transform" />
                <span className="font-display font-bold text-secondary">Message on WhatsApp</span>
             </button>
             <div className="flex gap-2">
                {[Instagram, Facebook, Play].map((Social, i) => (
                  <button key={i} className="w-14 h-14 rounded-full bg-surface-container-low border border-black/5 flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all">
                    <Social size={20} />
                  </button>
                ))}
             </div>
          </div>
       </div>

       <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="aspect-[16/10] lg:aspect-auto flex-grow rounded-[2.5rem] overflow-hidden glass-panel ambient-shadow relative group">
             <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3_QY2Ry8OrJceqzfTDoQogIP_C71hZZPq3XzVO0Kkpw3snoFpXJccqgfTDWVVuMNUXlQZLR6ItXrYn3sYmTRWw2ZGdPu1uL_chXjOd99U9NdzkVSQX93Hojokro-0KmlibyImN0EUKte0fBRBG8HpJRoPturR_59wV24yaxng54fCXW4ZAdBHjygvUDZJmRNdpCG42weykeVIH3UbGUHGI0zVnEMAbmqdeOi1aFyGI1DhiLj-zbADppSE6Rv4VR31ZALFKby8NP4" alt="Map" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
             <div className="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent pointer-events-none" />
             <div className="absolute bottom-8 left-8">
                <button className="bg-white text-primary font-sans font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full flex items-center gap-3 shadow-lg hover:bg-primary hover:text-white transition-all active:scale-95">
                  <MapPin size={16} /> Get Directions
                </button>
             </div>
          </div>

          <div className="glass-panel rounded-[2.5rem] p-10 flex flex-col md:flex-row items-center justify-between gap-10">
             <div>
               <h3 className="font-display text-2xl font-bold text-on-background mb-2">Clinic Hours</h3>
               <p className="font-sans text-secondary/60">Available by appointment.</p>
             </div>
             <div className="flex flex-col gap-3 min-w-[280px]">
                {[
                  { day: 'Monday - Friday', hours: '8:00 AM - 6:00 PM', closed: false },
                  { day: 'Saturday', hours: '9:00 AM - 2:00 PM', closed: false },
                  { day: 'Sunday', hours: 'Closed', closed: true }
                ].map((item, i) => (
                  <div key={i} className={`flex justify-between items-center py-2 border-b border-black/5 last:border-0 ${item.closed ? 'opacity-40 italic' : ''}`}>
                    <span className="font-sans text-sm font-semibold text-secondary">{item.day}</span>
                    <span className="font-sans text-sm text-on-background">{item.hours}</span>
                  </div>
                ))}
             </div>
          </div>
       </div>
    </section>
  </motion.div>
);

// --- Main App Component ---

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [screen]);

  return (
    <div className="min-h-screen bg-surface selection:bg-primary/20">
      <Nav currentScreen={screen} setScreen={setScreen} />
      
      <main className="relative overflow-hidden">
        <AnimatePresence mode="wait">
          {screen === 'home' && <HomeScreen setScreen={setScreen} />}
          {screen === 'clinic' && <ClinicScreen />}
          {screen === 'treatments' && <TreatmentsScreen setScreen={setScreen} />}
          {screen === 'booking' && <BookingScreen />}
          {screen === 'contact' && <ContactScreen />}
        </AnimatePresence>
      </main>

      <Footer setScreen={setScreen} />
    </div>
  );
}
