import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, ShieldCheck, HeartHandshake, Lightbulb, TrendingUp, Zap } from 'lucide-react';
import { CoreValue } from '../types';

export default function Values() {
  const [selectedValue, setSelectedValue] = useState<string>('S');

  const values: CoreValue[] = [
    {
      letter: 'S',
      title: 'Solution Oriented',
      description: 'Fokus penuh pada pemecahan masalah nyata klien melalui solusi taktis & strategis.',
      details: 'Kami tidak sekadar menulis kode atau menginstal software. Tim PT SSS selalu mengawali proses dengan mendengarkan hambatan nyata operasional Anda, lalu merancang arsitektur sistem digital yang memberikan solusi konkret untuk melipatgandakan produktivitas dan memotong biaya operasional Anda.'
    },
    {
      letter: 'I',
      title: 'Innovation',
      description: 'Terus berinovasi mengikuti dinamika tren teknologi dan pasar global.',
      details: 'Di era yang berubah dalam hitungan hari, kami memastikan sistem Anda tidak tertinggal. Kami aktif mengadopsi teknologi mutakhir seperti kecerdasan buatan (AI), otomatisasi cloud serverless, dan arsitektur mikro untuk menjaga daya saing bisnis Anda tetap di barisan terdepan.'
    },
    {
      letter: 'K',
      title: 'Knowledge',
      description: 'Keputusan berbasis data, riset mendalam, dan keahlian profesional teruji.',
      details: 'Keputusan rekayasa kami tidak didasarkan pada asumsi belaka. Seluruh rancangan sistem didukung riset komprehensif, analisis data yang matang, dan dikerjakan oleh tim developer berpengalaman dengan keahlian teknis tingkat tinggi.'
    },
    {
      letter: 'A',
      title: 'Agility',
      description: 'Cepat beradaptasi dengan perubahan teknologi dan kebutuhan bisnis klien.',
      details: 'Kami menerapkan metodologi Agile Scrum yang sangat fleksibel. Ini berarti Anda dapat mengontrol arah pengembangan secara berkala, melakukan iterasi cepat sesuai feedback pasar, dan merilis produk minimum yang layak (MVP) dalam waktu singkat tanpa mengorbankan kualitas.'
    },
    {
      letter: 'T',
      title: 'Trust',
      description: 'Menjaga integritas dan transparansi tinggi demi kenyamanan kemitraan jangka panjang.',
      details: 'Kepercayaan Anda adalah aset terbesar kami. PT SSS menjamin kerahasiaan data (NDA ketat), transparansi penuh pada rincian anggaran serta milestone pengerjaan, dan menyediakan dukungan pemeliharaan pasca-rilis yang jujur, responsif, dan dapat diandalkan setiap saat.'
    }
  ];

  const activeData = values.find((v) => v.letter === selectedValue) || values[0];

  return (
    <section id="values" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Circuit board styling elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:5rem_5rem] opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-brand-orange font-bold uppercase tracking-widest text-sm">Filosofi Kerja Kami</span>
          <h2 className="text-4xl font-extrabold sm:text-5xl tracking-tight">
            Nilai Inti <span className="text-brand-green">S.I.K.A.T</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Nilai inti yang melandasi setiap baris kode yang kami ketik dan setiap keputusan bisnis yang kami buat untuk menjamin kesuksesan Anda.
          </p>
        </div>

        {/* Dynamic Selector Row */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {values.map((v) => (
            <button
              key={v.letter}
              onClick={() => setSelectedValue(v.letter)}
              className={`w-16 h-16 rounded-2xl flex items-center justify-center font-black text-2xl transition-all duration-300 transform cursor-pointer border ${
                selectedValue === v.letter
                  ? 'bg-brand-orange text-white border-brand-orange scale-110 shadow-lg shadow-orange-500/25'
                  : 'bg-slate-800/60 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-white hover:scale-105'
              }`}
            >
              {v.letter}
            </button>
          ))}
        </div>

        {/* Detailed Value Card with Transition */}
        <div className="min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedValue}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-800/40 border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl backdrop-blur-md grid md:grid-cols-3 gap-8 items-center"
            >
              <div className="flex flex-col items-center md:items-start md:col-span-1 space-y-4 text-center md:text-left">
                <div className="w-20 h-20 bg-brand-orange/10 border border-brand-orange/30 rounded-2xl flex items-center justify-center text-brand-orange shadow-lg">
                  {selectedValue === 'S' && <Lightbulb className="w-10 h-10 animate-pulse" />}
                  {selectedValue === 'I' && <TrendingUp className="w-10 h-10" />}
                  {selectedValue === 'K' && <Award className="w-10 h-10" />}
                  {selectedValue === 'A' && <Zap className="w-10 h-10" />}
                  {selectedValue === 'T' && <HeartHandshake className="w-10 h-10" />}
                </div>
                <div>
                  <span className="text-xs font-bold text-brand-green uppercase tracking-widest">
                    Nilai "{selectedValue}"
                  </span>
                  <h3 className="text-2xl font-extrabold text-white mt-1">
                    {activeData.title}
                  </h3>
                </div>
              </div>

              <div className="md:col-span-2 space-y-4">
                <p className="text-lg font-semibold text-slate-200">
                  {activeData.description}
                </p>
                <p className="text-slate-400 leading-relaxed text-sm">
                  {activeData.details}
                </p>
                <div className="pt-4 flex items-center space-x-2 text-brand-green font-bold text-xs">
                  <ShieldCheck className="w-4 h-4" />
                  <span>PT SSS Professional Guarantee</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
