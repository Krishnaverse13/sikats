import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MapPin, Send, MessageSquare, ShieldCheck, CheckCircle2, History, Trash2, Clock } from 'lucide-react';
import { ContactMessage } from '../types';

interface ContactFormProps {
  prefilledDetails: string;
}

export default function ContactForm({ prefilledDetails }: ContactFormProps) {
  // Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  
  // App States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [localMessages, setLocalMessages] = useState<ContactMessage[]>([]);

  // Load sent messages history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('pt_sikat_messages');
    if (saved) {
      try {
        setLocalMessages(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse messages', e);
      }
    }
  }, []);

  // Sync prefilled details from estimator
  useEffect(() => {
    if (prefilledDetails) {
      setMessage((prev) => {
        const prefix = `Halo PT Sikat Sarana Sukses,\n\nSaya telah merancang rencana menggunakan Smart Estimator:\n`;
        const suffix = `\n\nSilakan hubungi saya untuk konsultasi lebih lanjut terkait rencana ini. Terima kasih!`;
        return `${prefix}${prefilledDetails}${suffix}`;
      });
    }
  }, [prefilledDetails]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!name.trim()) newErrors.name = 'Nama lengkap wajib diisi.';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = 'Alamat email wajib diisi.';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Format email tidak valid.';
    }

    if (!message.trim() || message.length < 10) {
      newErrors.message = 'Pesan minimal terdiri dari 10 karakter.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate server request
    setTimeout(() => {
      const newMessage: ContactMessage = {
        id: `msg-${Date.now()}`,
        name,
        email,
        company: company.trim() || undefined,
        message,
        timestamp: new Date().toLocaleString('id-ID')
      };

      const updated = [newMessage, ...localMessages];
      setLocalMessages(updated);
      localStorage.setItem('pt_sikat_messages', JSON.stringify(updated));

      setIsSubmitting(false);
      setShowSuccessModal(true);

      // Reset Form fields
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
      setErrors({});
    }, 1500);
  };

  const handleClearHistory = () => {
    if (window.confirm('Hapus seluruh riwayat pengiriman pesan lokal Anda?')) {
      localStorage.removeItem('pt_sikat_messages');
      setLocalMessages([]);
    }
  };

  return (
    <section id="kontak" className="py-24 bg-slate-900 text-white relative overflow-hidden border-t border-slate-800">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-brand-green/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-20">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-brand-orange text-xs font-bold uppercase tracking-widest">
            <MessageSquare className="w-4 h-4" />
            <span>Kontak Kami</span>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Hubungi Konsultan Kami
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Diskusikan visi digital Anda bersama tim ahli kami. Ajukan pertanyaan, penawaran harga khusus, atau jadwalkan demo gratis sekarang.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Contact Information Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Info Block */}
            <div className="p-8 bg-slate-800/40 border border-slate-800 rounded-3xl backdrop-blur-md space-y-6">
              <h3 className="text-xl font-bold tracking-tight text-white flex items-center space-x-2">
                <span>Informasi Resmi PT SSS</span>
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Kami siap merespons surat elektronik, panggilan telepon, maupun kunjungan resmi Anda dengan cepat dan ramah.
              </p>

              {/* Detail Items */}
              <div className="space-y-4 pt-2">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-brand-orange/10 border border-brand-orange/30 text-brand-orange rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 block uppercase">Alamat Kantor:</span>
                    <span className="text-sm text-slate-200 font-medium">Jakarta, Indonesia</span>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-brand-green/10 border border-brand-green/30 text-brand-green rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 block uppercase">Email Support:</span>
                    <a href="mailto:info@sikatsarana.com" className="text-sm text-brand-green font-medium hover:underline">
                      info@sikatsarana.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* SLA Info Card */}
            <div className="p-8 bg-slate-800/20 border border-slate-800 rounded-3xl flex items-start space-x-4">
              <div className="w-12 h-12 bg-brand-green/10 border border-brand-green/20 text-brand-green rounded-2xl flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 animate-pulse" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-white text-base">Jaminan Respon 24 Jam</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Seluruh pesan konsultasi yang masuk melalui situs resmi dijamin mendapatkan balasan rekomendasi teknis & penawaran awal selambat-lambatnya dalam waktu 24 jam kerja.
                </p>
              </div>
            </div>

            {/* Interactive Local History */}
            {localMessages.length > 0 && (
              <div className="p-6 bg-slate-850 border border-slate-800/80 rounded-3xl space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center space-x-2">
                    <History className="w-4 h-4 text-brand-orange" />
                    <span>Daftar Tiket Kiriman Anda ({localMessages.length})</span>
                  </span>
                  <button 
                    onClick={handleClearHistory}
                    className="p-1 hover:bg-slate-800 text-rose-400 hover:text-rose-500 rounded transition-colors cursor-pointer"
                    title="Hapus Riwayat"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="max-h-48 overflow-y-auto space-y-2 pr-1 scrollbar-thin scrollbar-thumb-slate-700">
                  {localMessages.map((msg) => (
                    <div key={msg.id} className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1.5 text-xs text-left">
                      <div className="flex justify-between text-slate-400 font-medium">
                        <span className="text-white font-bold">{msg.name}</span>
                        <span className="flex items-center gap-1 font-mono text-[10px]">
                          <Clock className="w-3 h-3" />
                          {msg.timestamp.split(' ')[0]}
                        </span>
                      </div>
                      <p className="text-slate-300 line-clamp-2 italic">"{msg.message}"</p>
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-brand-green font-semibold">Terkirim Lokal</span>
                        <span className="text-slate-500 font-mono">{msg.email}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-7 bg-slate-800/40 border border-slate-800 rounded-3xl p-8 md:p-10 backdrop-blur-md">
            <h3 className="text-2xl font-extrabold text-white tracking-tight mb-6">
              Kirim Pesan Langsung
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Yudhistira"
                  className={`w-full px-4 py-3.5 bg-slate-900 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 text-white placeholder-slate-500 transition-colors ${
                    errors.name ? 'border-rose-500' : 'border-slate-800'
                  }`}
                />
                {errors.name && <span className="text-xs text-rose-400 font-medium">{errors.name}</span>}
              </div>

              {/* Email & Company (Flex Row) */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                    Alamat Email Aktif *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@perusahaan.com"
                    className={`w-full px-4 py-3.5 bg-slate-900 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 text-white placeholder-slate-500 transition-colors ${
                      errors.email ? 'border-rose-500' : 'border-slate-800'
                    }`}
                  />
                  {errors.email && <span className="text-xs text-rose-400 font-medium">{errors.email}</span>}
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                    Nama Perusahaan / Organisasi
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Contoh: PT Sukses Mandiri"
                    className="w-full px-4 py-3.5 bg-slate-900 border border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 text-white placeholder-slate-500 transition-colors"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                  Rincian Kebutuhan atau Pertanyaan Anda *
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  placeholder="Tuliskan ide aplikasi Anda, perkiraan jadwal, atau pertanyaan seputar layanan kami..."
                  className={`w-full px-4 py-3.5 bg-slate-900 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 text-white placeholder-slate-500 transition-colors resize-none ${
                    errors.message ? 'border-rose-500' : 'border-slate-800'
                  }`}
                />
                {errors.message && <span className="text-xs text-rose-400 font-medium">{errors.message}</span>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-xl text-sm font-extrabold text-white flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                  isSubmitting
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    : 'bg-brand-orange hover:bg-orange-600 shadow-lg shadow-orange-950/40 active:scale-95'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-slate-600 border-t-brand-orange rounded-full animate-spin" />
                    <span>Sedang Mengirim Pesan...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Kirim Pesan Konsultasi</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Success Modal Backdrop & Body */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSuccessModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center z-10 space-y-6"
            >
              <div className="w-16 h-16 bg-brand-green/20 border border-brand-green/40 text-brand-green rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-950/50">
                <CheckCircle2 className="w-10 h-10 animate-bounce" />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-white">Pesan Anda Terkirim!</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Terima kasih atas minat Anda pada layanan <span className="text-brand-orange font-bold">PT SSS</span>. Pesan Anda telah kami rekam dan simpan dalam sesi lokal.
                </p>
                <p className="text-xs text-slate-400">
                  Konsultan teknis kami akan membalas rincian konsultasi ke alamat email yang Anda lampirkan segera.
                </p>
              </div>

              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full py-3 bg-brand-green hover:bg-emerald-650 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer"
              >
                Kembali Ke Dashboard
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
