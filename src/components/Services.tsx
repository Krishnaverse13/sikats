import React from 'react';
import { motion } from 'motion/react';
import { Code2, Smartphone, Database, Palette, ShieldCheck, Check } from 'lucide-react';

interface ServiceItem {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  colorClass: string;
  iconBgClass: string;
}

export default function Services() {
  const services: ServiceItem[] = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: 'Web & API Development',
      subtitle: 'Modern & High Performance',
      description: 'Pembuatan aplikasi web modern, portal interaktif, dan arsitektur backend RESTful / GraphQL API kustom dengan keamanan tingkat tinggi.',
      features: ['Sistem Responsif & SEO-Ready', 'Arsitektur Single Page App (SPA)', 'Backend Aman & Terintegrasi', 'Dashboard Admin Terpusat'],
      colorClass: 'border-slate-200 hover:border-brand-orange hover:shadow-orange-100',
      iconBgClass: 'bg-orange-50 text-brand-orange border-orange-100'
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: 'Mobile App Engineering',
      subtitle: 'Native & Cross-Platform',
      description: 'Pengembangan aplikasi mobile kelas dunia untuk platform iOS dan Android guna memberikan aksesibilitas penuh bagi pengguna Anda.',
      features: ['Flutter & React Native', 'UI/UX Mobile Intuitif', 'Integrasi GPS, Kamera, & Sensor', 'Publikasi App Store & Play Store'],
      colorClass: 'border-slate-200 hover:border-brand-green hover:shadow-emerald-100',
      iconBgClass: 'bg-emerald-50 text-brand-green border-emerald-100'
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: 'Cloud & Infrastructure',
      subtitle: 'Scalable & Always Online',
      description: 'Migrasi infrastruktur lama, konfigurasi arsitektur cloud multi-server, serta integrasi database terdistribusi dengan keandalan maksimal.',
      features: ['Google Cloud, AWS, & Vercel', 'Otomatisasi Server & Serverless', 'Sistem Backup Terjadwal', 'Proteksi Enskripsi Database'],
      colorClass: 'border-slate-200 hover:border-brand-orange hover:shadow-orange-100',
      iconBgClass: 'bg-orange-50 text-brand-orange border-orange-100'
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: 'UI/UX Design & Consulting',
      subtitle: 'User-Centric Interfaces',
      description: 'Perancangan wireframe, prototype interaktif, dan visual mockup yang dirancang dari nol berdasarkan riset persona pengguna sesungguhnya.',
      features: ['Riset Pengguna & Wireframing', 'Prototyping Interaktif di Figma', 'Brand Guidelines & Konsistensi', 'Usability Testing Komprehensif'],
      colorClass: 'border-slate-200 hover:border-brand-green hover:shadow-emerald-100',
      iconBgClass: 'bg-emerald-50 text-brand-green border-emerald-100'
    }
  ];

  const handleScrollToCalculator = () => {
    const el = document.querySelector('#estimator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="layanan" className="py-24 bg-slate-50 border-y border-slate-200/50">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Layout Heading */}
        <div className="flex flex-col lg:flex-row gap-12 items-start lg:items-center justify-between mb-20">
          <div className="max-w-xl space-y-4">
            <span className="text-brand-green font-bold uppercase tracking-widest text-sm">Layanan Kami</span>
            <h3 className="text-4xl font-extrabold text-slate-900 leading-tight tracking-tight sm:text-5xl">
              Solusi Digital yang Memberdayakan Bisnis Anda
            </h3>
            <p className="text-slate-600">
              Kami menyediakan rekayasa teknologi ujung ke ujung (end-to-end) dengan komitmen penuh pada efisiensi operasional dan keamanan data jangka panjang.
            </p>
          </div>
          
          <button 
            onClick={handleScrollToCalculator}
            className="px-6 py-3 bg-brand-orange text-white rounded-xl text-sm font-bold shadow-lg shadow-orange-100 hover:bg-orange-650 transition-all cursor-pointer inline-flex items-center space-x-2 shrink-0 group active:scale-95"
          >
            <span>Eksplorasi Rekomendasi Solusi</span>
            <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
          </button>
        </div>

        {/* Services Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((svc, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`p-8 bg-white rounded-3xl border transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between ${svc.colorClass}`}
            >
              <div>
                {/* Icon Circle */}
                <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center mb-6 shadow-sm ${svc.iconBgClass}`}>
                  {svc.icon}
                </div>
                
                {/* Title and Subtitle */}
                <div className="mb-4">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400">
                    {svc.subtitle}
                  </span>
                  <h4 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                    {svc.title}
                  </h4>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {svc.description}
                </p>
              </div>

              {/* Bullet Features */}
              <div className="border-t border-slate-100 pt-6 space-y-3">
                {svc.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-center space-x-2 text-xs font-semibold text-slate-700">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 text-brand-green flex items-center justify-center shrink-0 border border-emerald-100">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Informational Banner */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 to-slate-950 text-white rounded-3xl p-8 border border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg font-bold">Butuh Layanan Khusus atau Konsultasi IT Gratis?</h4>
            <p className="text-sm text-slate-400">Hubungi tim ahli kami sekarang untuk mendiskusikan rencana digitalisasi Anda.</p>
          </div>
          <a
            href="#kontak"
            className="px-6 py-3 bg-brand-green text-white font-bold rounded-xl text-xs hover:bg-emerald-650 transition-colors cursor-pointer shrink-0 active:scale-95"
          >
            Jadwalkan Konsultasi Gratis
          </a>
        </div>
      </div>
    </section>
  );
}
