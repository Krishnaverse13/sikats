import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, Shield, Target, Smartphone, Zap, Users, Code, Cloud, Network } from 'lucide-react';

interface Pillar {
  number: string;
  title: string;
  description: string;
  techKeywords: string[];
  exampleProject: string;
}

export default function VisionMission() {
  const [activePillar, setActivePillar] = useState<number | null>(null);

  const pillars: Pillar[] = [
    {
      number: '01',
      title: 'Aplikasi User-Friendly & Scalable',
      description: 'Pengembangan aplikasi mobile & web yang mengutamakan UX intuitif, performa tinggi, dan struktur kode yang mudah diskalakan seiring pertumbuhan bisnis.',
      techKeywords: ['React', 'Node.js', 'Next.js', 'Flutter', 'TypeScript'],
      exampleProject: 'Sistem ERP Multi-Tenant & Aplikasi Mobile Finansial'
    },
    {
      number: '02',
      title: 'Akselerasi Digital UMKM & Institusi',
      description: 'Menyediakan platform teknologi terjangkau dan tepat guna yang membantu bisnis lokal, instansi, dan UMKM beralih dari manual ke sistem otomatisasi penuh.',
      techKeywords: ['Payment Gateways', 'SaaS', 'Cloud Accounting', 'POS Integration'],
      exampleProject: 'Platform E-Commerce & POS Pintar untuk Manajemen Inventori'
    },
    {
      number: '03',
      title: 'Kecepatan & Keberlanjutan Sistem',
      description: 'Layanan IT berkualitas tinggi dengan SLA terjamin, otomatisasi deployment (CI/CD), serta arsitektur tangguh yang meminimalkan downtime.',
      techKeywords: ['Docker', 'AWS / Google Cloud', 'CI/CD', 'Automated Testing'],
      exampleProject: 'Infrastruktur Cloud-Native dengan Auto-Scaling & Load Balancing'
    },
    {
      number: '04',
      title: 'Ekosistem Kolaboratif Berkelanjutan',
      description: 'Membangun sinergi kuat antara tim pengembang kami, mitra bisnis, dan talenta digital terbaik untuk menciptakan inovasi yang berdampak nyata.',
      techKeywords: ['Open APIs', 'Agile Scrum', 'Knowledge Sharing', 'Co-Creation Labs'],
      exampleProject: 'Integrasi API Terbuka untuk Kolaborasi Lintas Platform'
    }
  ];

  return (
    <section id="visi-misi" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-100/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-100/30 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 max-w-6xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-brand-green text-xs font-bold uppercase tracking-widest">
            <Target className="w-4.5 h-4.5" />
            <span>Visi & Misi Kami</span>
          </div>
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Membangun Ekosistem Digital Global
          </h2>
          <p className="text-slate-600 text-lg">
            Dengan komitmen tinggi pada kualitas dan inovasi, kami memandu langkah bisnis Anda menuju puncak efisiensi operasional.
          </p>
        </div>

        {/* Vision Highlight Card */}
        <div className="relative mb-20">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-orange/5 to-brand-green/5 rounded-[2.5rem] blur-xl" />
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-10 md:p-16 border border-slate-800 shadow-2xl overflow-hidden group"
          >
            {/* Visual background grid effect */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-orange/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-green/10 rounded-full blur-3xl" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-10">
              <div className="w-16 h-16 bg-brand-green text-white rounded-2xl flex items-center justify-center shrink-0 shadow-xl shadow-brand-green/20">
                <Eye className="w-8 h-8" />
              </div>
              <div className="space-y-4 text-center md:text-left">
                <span className="text-xs font-bold text-brand-green uppercase tracking-widest">Visi PT SSS</span>
                <p className="text-2xl md:text-3xl font-extrabold leading-snug text-slate-100 tracking-tight">
                  "Menjadi perusahaan IT terpercaya yang menghadirkan solusi digital inovatif, adaptif, dan berdaya saing global."
                </p>
                <div className="w-24 h-1 bg-brand-orange rounded-full mt-4 mx-auto md:mx-0" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mission Pillars Grid */}
        <div className="space-y-6">
          <div className="text-center md:text-left mb-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Pilar Misi Kami (Klik untuk detail pengerjaan)</h4>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {pillars.map((pillar, index) => {
              const isSelected = activePillar === index;
              return (
                <motion.div
                  key={index}
                  layout
                  onClick={() => setActivePillar(isSelected ? null : index)}
                  className={`p-8 rounded-3xl border transition-all duration-300 cursor-pointer text-left relative ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-800 shadow-xl shadow-slate-950/20'
                      : 'bg-slate-50 text-slate-800 border-slate-200/60 hover:border-brand-green hover:bg-slate-50/50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-6">
                    <span className={`text-4xl font-extrabold tracking-tight ${
                      isSelected ? 'text-brand-orange' : 'text-slate-300'
                    }`}>
                      {pillar.number}
                    </span>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isSelected ? 'bg-brand-green/20 text-brand-green' : 'bg-slate-200/50 text-slate-600'
                    }`}>
                      {index === 0 && <Code className="w-5 h-5" />}
                      {index === 1 && <Smartphone className="w-5 h-5" />}
                      {index === 2 && <Zap className="w-5 h-5" />}
                      {index === 3 && <Users className="w-5 h-5" />}
                    </div>
                  </div>

                  <h4 className="text-xl font-bold tracking-tight mb-3">
                    {pillar.title}
                  </h4>
                  
                  <p className={`text-sm leading-relaxed mb-4 ${
                    isSelected ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    {pillar.description}
                  </p>

                  {/* Expandable details */}
                  {isSelected ? (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="pt-4 border-t border-slate-800 space-y-4"
                    >
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-2">Teknologi Utama:</span>
                        <div className="flex flex-wrap gap-2">
                          {pillar.techKeywords.map((tech) => (
                            <span key={tech} className="px-2.5 py-1 bg-slate-800 text-slate-300 rounded text-xs font-mono">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">Contoh Studi Kasus:</span>
                        <span className="text-xs text-brand-green font-medium">{pillar.exampleProject}</span>
                      </div>
                    </motion.div>
                  ) : (
                    <span className="text-xs text-brand-green font-semibold hover:underline block pt-2">
                      Lihat Detail Teknis &rarr;
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
