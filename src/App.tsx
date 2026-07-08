import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VisionMission from './components/VisionMission';
import Values from './components/Values';
import Services from './components/Services';
import BudgetCalculator from './components/BudgetCalculator';
import ContactForm from './components/ContactForm';
import { ArrowUp, Star, Award, ShieldAlert, Sparkles, Send } from 'lucide-react';

export default function App() {
  const [prefilledDetails, setPrefilledDetails] = useState('');

  const handleApplyPlan = (details: string) => {
    setPrefilledDetails(details);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-slate-50 font-sans selection:bg-orange-100 selection:text-orange-700 antialiased overflow-x-hidden">
      
      {/* Dynamic Navigation Bar */}
      <Navbar />

      {/* Main Sections */}
      <main>
        {/* Interactive Hero with Background Video Loop */}
        <Hero />

        {/* Vision & Mission with Interactive Tech Panels */}
        <VisionMission />

        {/* S.I.K.A.T Interactive Philosophy Value Matrix */}
        <Values />

        {/* Dynamic Service Grid */}
        <Services />

        {/* Smart IT Solution & Tech Stack Estimator */}
        <BudgetCalculator onApplyPlan={handleApplyPlan} />

        {/* Contact Form with Pre-filled Inquiries & Inbox History */}
        <ContactForm prefilledDetails={prefilledDetails} />
      </main>

      {/* Premium Footer with Extensive Links & SEO Site Architecture */}
      <footer className="bg-slate-950 text-slate-400 py-20 relative overflow-hidden">
        {/* Ambient Footer Glow */}
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-brand-green/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-brand-orange/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Column 1: Brand & Philosophy */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3 text-white">
                <img 
                  src="https://sikatsaranasukses.co.id/SSS.png" 
                  alt="Logo PT SSS" 
                  className="h-10 w-auto object-contain brightness-0 invert"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
                <span className="font-extrabold text-sm tracking-tight">PT SIKAT SARANA SUKSES</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                Partner Transformasi Digital yang Solutif, Adaptif, dan Terpercaya. Menghadirkan dampak nyata melalui inovasi yang tepat sasaran untuk mendukung keberhasilan jangka panjang bisnis Anda.
              </p>
              <div className="flex items-center space-x-2 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                <Award className="w-4 h-4 text-brand-orange" />
                <span>Indonesian Trusted IT Enterprise</span>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">Navigasi Utama</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li>
                  <a href="#filosofi" className="hover:text-brand-orange transition-colors flex items-center space-x-1">
                    <span>&rarr;</span> <span>Filosofi & Hero</span>
                  </a>
                </li>
                <li>
                  <a href="#visi-misi" className="hover:text-brand-green transition-colors flex items-center space-x-1">
                    <span>&rarr;</span> <span>Visi & Misi</span>
                  </a>
                </li>
                <li>
                  <a href="#values" className="hover:text-brand-orange transition-colors flex items-center space-x-1">
                    <span>&rarr;</span> <span>Core Values (S.I.K.A.T)</span>
                  </a>
                </li>
                <li>
                  <a href="#layanan" className="hover:text-brand-green transition-colors flex items-center space-x-1">
                    <span>&rarr;</span> <span>Layanan Rekayasa</span>
                  </a>
                </li>
                <li>
                  <a href="#estimator" className="hover:text-brand-orange transition-colors flex items-center space-x-1">
                    <span>&rarr;</span> <span>Smart Estimator</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Market Focus */}
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">Fokus Target Pasar</h4>
              <ul className="space-y-4 text-sm font-medium text-slate-500">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                  <span>UMKM & Startup Lokal</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                  <span>Korporasi Menengah</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                  <span>Instansi Pendidikan</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                  <span>Pemerintahan & B2G Solutions</span>
                </li>
              </ul>
            </div>

            {/* Column 4: Location Info */}
            <div className="space-y-6">
              <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-1">Kontak Resmi</h4>
              <div className="space-y-4 text-sm">
                <p className="flex items-start">
                  <span className="mr-3 text-brand-orange font-bold">📍</span>
                  <span>Jakarta, Indonesia</span>
                </p>
                <p className="flex items-center">
                  <span className="mr-3 text-brand-orange font-bold">✉️</span>
                  <a href="mailto:info@sikatsarana.com" className="hover:text-brand-green transition-colors">
                    info@sikatsarana.com
                  </a>
                </p>
              </div>

              {/* Secure Stamp */}
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex items-center space-x-2 text-[10px] text-slate-400">
                <ShieldAlert className="w-4 h-4 text-brand-green shrink-0" />
                <span>SSL Secured & Vercel-Ready Deployment</span>
              </div>
            </div>
          </div>

          {/* Copyright Section */}
          <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center text-xs text-slate-600 gap-4">
            <p>&copy; {new Date().getFullYear()} PT SIKAT SARANA SUKSES. Semua Hak Dilindungi Undang-Undang.</p>
            
            <button
              onClick={handleScrollToTop}
              className="p-3 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:text-white rounded-full transition-all cursor-pointer flex items-center justify-center text-slate-400 hover:scale-110 active:scale-95"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
