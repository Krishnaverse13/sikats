import React, { useState } from 'react';
import { Terminal, Play, Check, FileText, Sparkles, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Hero() {
  const [terminalState, setTerminalState] = useState<'idle' | 'running' | 'success'>('idle');
  const [showPitchDeck, setShowPitchDeck] = useState(false);

  const handleRunCode = () => {
    if (terminalState !== 'idle') return;
    setTerminalState('running');
    setTimeout(() => {
      setTerminalState('success');
    }, 1800);
  };

  const handleResetTerminal = () => {
    setTerminalState('idle');
  };

  const handleScrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="filosofi" className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden bg-slate-950">
      {/* Background Video Loop */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          poster="https://sikatsaranasukses.co.id/SSS.png"
          className="w-full h-full object-cover opacity-35"
          referrerPolicy="no-referrer"
        >
          <source src="https://sikatsaranasukses.co.id/sss.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Deep Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-950/85 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950 z-10" />
      </div>

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-20">
        {/* Left Side Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white space-y-8"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-orange"></span>
            </span>
            <span>Technology with Purpose</span>
          </div>

          <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold leading-[1.1] tracking-tight">
            Innovation with <br />
            <span className="text-gradient font-black">Impact.</span>
          </h1>

          <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-xl">
            Kami meyakini bahwa teknologi adalah solusi strategis untuk meningkatkan efisiensi, daya saing, dan keberlanjutan bisnis Anda di era digital.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button 
              onClick={() => handleScrollToSection('#estimator')}
              className="px-8 py-4 bg-brand-orange hover:bg-orange-600 text-white rounded-xl font-bold transition-all shadow-lg shadow-orange-950/40 active:scale-95 cursor-pointer flex items-center space-x-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>Mulai Transformasi</span>
            </button>
            <button 
              onClick={() => setShowPitchDeck(true)}
              className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/20 rounded-xl font-bold transition-all backdrop-blur-sm active:scale-95 cursor-pointer flex items-center space-x-2"
            >
              <FileText className="w-5 h-5 text-slate-400" />
              <span>Lihat Pitch Deck</span>
            </button>
          </div>
        </motion.div>

        {/* Right Side Interactive Code Terminal */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Subtle glow background */}
          <div className="absolute -inset-4 bg-gradient-to-r from-orange-500 to-emerald-500 rounded-3xl blur-[80px] opacity-25 animate-pulse" />
          
          <div className="relative bg-slate-900/95 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-lg">
            {/* Window Bar */}
            <div className="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <div className="w-3.5 h-3.5 rounded-full bg-rose-500" />
                <div className="w-3.5 h-3.5 rounded-full bg-amber-500" />
                <div className="w-3.5 h-3.5 rounded-full bg-emerald-500" />
                <span className="text-xs text-slate-400 font-mono pl-4">partner.ts</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-[10px] bg-slate-800 text-slate-300 font-mono px-2 py-0.5 rounded uppercase">TypeScript</span>
              </div>
            </div>

            {/* Code Content */}
            <div className="p-8 font-mono text-sm leading-relaxed text-slate-300 overflow-x-auto min-h-[260px] flex flex-col justify-between">
              <div>
                <p className="text-slate-500 mb-2">// Inisialisasi PT Sikat Sarana Sukses</p>
                <p className="text-emerald-400">
                  <span className="text-purple-400">import</span> {'{ DigitalPartner }'} <span className="text-purple-400">from</span> <span className="text-orange-300">"pt-sikat"</span>;
                </p>
                <p className="mt-4">
                  <span className="text-purple-400">const</span> ptSikat = <span className="text-blue-400">new</span> <span className="text-teal-300">DigitalPartner</span>();
                </p>
                <p className="mt-2 text-slate-400">
                  <span className="text-purple-400">await</span> ptSikat.<span className="text-yellow-300">transform</span>({'{'}
                </p>
                <p className="pl-6 text-emerald-300">
                  target: <span className="text-orange-300">"MarketLeader"</span>,
                </p>
                <p className="pl-6 text-emerald-300">
                  impact: <span className="text-orange-300">true</span>,
                </p>
                <p className="pl-6 text-emerald-300">
                  innovation: <span className="text-orange-300">"HighFrequency"</span>,
                </p>
                <p className="pl-6 text-emerald-300">
                  support: <span className="text-orange-300">"24_7_Professional"</span>
                </p>
                <p className="text-slate-400">{'}'});</p>
              </div>

              {/* Console Output Screen */}
              <div className="mt-6 pt-4 border-t border-slate-800 font-mono text-xs">
                {terminalState === 'idle' && (
                  <p className="text-slate-500 flex items-center space-x-2">
                    <Terminal className="w-4 h-4 text-slate-600 shrink-0" />
                    <span>Klik "Jalankan Kode" untuk menguji integrasi...</span>
                  </p>
                )}
                {terminalState === 'running' && (
                  <div className="space-y-1.5 text-orange-400">
                    <p className="flex items-center space-x-2">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin shrink-0" />
                      <span>[COMPILE] Memuat modul transformasi digital...</span>
                    </p>
                    <p className="pl-5 text-slate-400">Menghubungkan klien dengan ekosistem PT Sikat...</p>
                  </div>
                )}
                {terminalState === 'success' && (
                  <div className="space-y-1.5 text-emerald-400">
                    <p className="flex items-center space-x-2 font-bold">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>[SUCCESS] Transformasi Sukses!</span>
                    </p>
                    <p className="pl-6 text-slate-300">Hasil: Sistem cloud dikonfigurasi, Keamanan diperkuat (+95%), Performa Web/Mobile optimal.</p>
                    <p className="pl-6 text-slate-500 text-[10px]">Eksekusi selesai dalam 1.4s.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Run Button Panel */}
            <div className="flex justify-end items-center px-6 py-4 bg-slate-900 border-t border-slate-800 gap-3">
              {terminalState === 'success' && (
                <button
                  onClick={handleResetTerminal}
                  className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-white transition-colors bg-slate-800 hover:bg-slate-750 rounded-lg cursor-pointer"
                >
                  Reset
                </button>
              )}
              <button
                onClick={handleRunCode}
                disabled={terminalState === 'running'}
                className={`px-5 py-2.5 rounded-lg text-xs font-bold flex items-center space-x-2 cursor-pointer transition-all ${
                  terminalState === 'running'
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    : terminalState === 'success'
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-950/50'
                    : 'bg-brand-orange hover:bg-orange-600 text-white shadow-lg shadow-orange-950/50'
                }`}
              >
                {terminalState === 'running' ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Mengeksekusi...</span>
                  </>
                ) : terminalState === 'success' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Selesai</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Jalankan Kode</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Pitch Deck Modal */}
      <AnimatePresence>
        {showPitchDeck && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPitchDeck(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-8 shadow-2xl text-left z-10"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-brand-orange/20 border border-brand-orange/40 rounded-xl flex items-center justify-center text-brand-orange">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-white">Company Pitch Deck Preview</h3>
                    <p className="text-xs text-slate-400">Ringkasan Eksekutif PT Sikat Sarana Sukses</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowPitchDeck(false)}
                  className="p-1.5 hover:bg-slate-800 transition-colors rounded-lg text-slate-400 hover:text-white cursor-pointer"
                >
                  <XIcon className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6 text-slate-300 text-sm leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
                <div className="p-4 bg-slate-800/50 border border-slate-800 rounded-xl">
                  <h4 className="text-white font-bold mb-1 text-base text-brand-orange">1. Siapa Kami (PT Sikat Sarana Sukses)</h4>
                  <p>
                    PT Sikat Sarana Sukses adalah entitas teknologi inovatif yang berkomitmen tinggi menjadi Partner Transformasi Digital yang adaptif, aman, dan berdaya saing global untuk korporasi, UMKM, instansi pendidikan, dan B2G.
                  </p>
                </div>

                <div className="p-4 bg-slate-800/50 border border-slate-800 rounded-xl">
                  <h4 className="text-white font-bold mb-1 text-base text-brand-green">2. Masalah & Tantangan Pasar</h4>
                  <ul className="list-disc list-inside space-y-1 pl-1">
                    <li>Lambatnya adaptasi teknologi baru oleh bisnis konvensional.</li>
                    <li>Kurangnya keamanan data & ancaman siber yang kian meningkat.</li>
                    <li>Aplikasi kustom yang tidak scalable atau terlalu mahal dikembangkan.</li>
                  </ul>
                </div>

                <div className="p-4 bg-slate-800/50 border border-slate-800 rounded-xl">
                  <h4 className="text-white font-bold mb-1 text-base text-brand-orange">3. Solusi Kami</h4>
                  <p>
                    Menyediakan arsitektur piranti lunak (Software & Web) yang tangguh, migrasi cloud tanpa hambatan, serta konsultasi IT yang komprehensif untuk memastikan integrasi dan percepatan operasional tercapai dengan aman.
                  </p>
                </div>

                <div className="p-4 bg-slate-800/50 border border-slate-800 rounded-xl">
                  <h4 className="text-white font-bold mb-1 text-base text-brand-green">4. Model Bisnis & Target</h4>
                  <p>
                    Kami menyediakan model pengerjaan proyek agile yang transparan, dari SaaS, custom contract development, hingga retainers bulanan untuk menjamin kemitraan berlanjut (sustainable digital partnership).
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-8 pt-4 border-t border-slate-800">
                <button
                  onClick={() => setShowPitchDeck(false)}
                  className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Tutup
                </button>
                <button
                  onClick={() => {
                    setShowPitchDeck(false);
                    handleScrollToSection('#kontak');
                  }}
                  className="px-5 py-2.5 bg-brand-orange hover:bg-orange-600 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-lg shadow-orange-950/50"
                >
                  Hubungi Agen Penjualan
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

// Simple Helper Icon component to prevent imports that could crash
function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  );
}
