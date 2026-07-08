import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calculator, Cpu, Clock, Coins, Check, AlertCircle, ArrowRight, Layers } from 'lucide-react';

interface ProjectType {
  id: string;
  name: string;
  baseBudget: number;
  baseDays: number;
  recommendedStack: string;
}

interface Scale {
  id: string;
  name: string;
  multiplier: number;
  daysAdded: number;
}

interface Integration {
  id: string;
  name: string;
  price: number;
  daysAdded: number;
}

interface BudgetCalculatorProps {
  onApplyPlan: (planDetails: string) => void;
}

export default function BudgetCalculator({ onApplyPlan }: BudgetCalculatorProps) {
  const projectTypes: ProjectType[] = [
    { id: 'web', name: 'Web Portal / Dashboard ERP', baseBudget: 15000000, baseDays: 20, recommendedStack: 'React, Node.js, Express, PostgreSQL, Tailwind' },
    { id: 'mobile', name: 'Mobile App (iOS & Android)', baseBudget: 25000000, baseDays: 30, recommendedStack: 'Flutter / React Native, Firebase, Cloud API' },
    { id: 'landing', name: 'Landing Page / Profile Perusahaan', baseBudget: 5000000, baseDays: 7, recommendedStack: 'React, Vite, Motion, Tailwind CSS' },
    { id: 'cloud', name: 'Infrastruktur Cloud & Audit Keamanan', baseBudget: 10000000, baseDays: 10, recommendedStack: 'AWS / GCP, Docker, Security Hardening, CI/CD' }
  ];

  const scales: Scale[] = [
    { id: 'small', name: 'Simple (UMKM / Startup MVP)', multiplier: 1.0, daysAdded: 0 },
    { id: 'medium', name: 'Medium (Bisnis Berkembang)', multiplier: 1.5, daysAdded: 15 },
    { id: 'complex', name: 'Complex (Skala Korporasi & High Security)', multiplier: 2.2, daysAdded: 30 }
  ];

  const integrations: Integration[] = [
    { id: 'payment', name: 'Payment Gateway (Midtrans/Stripe)', price: 4000000, daysAdded: 5 },
    { id: 'auth', name: 'OAuth Single Sign-On (Google/Apple)', price: 2000000, daysAdded: 3 },
    { id: 'chat', name: 'Live Chat & Real-time Notification', price: 3500000, daysAdded: 4 },
    { id: 'analytics', name: 'Admin Dashboard & Analytics BI', price: 5000000, daysAdded: 6 }
  ];

  const [selectedType, setSelectedType] = useState<string>('web');
  const [selectedScale, setSelectedScale] = useState<string>('small');
  const [selectedIntegrations, setSelectedIntegrations] = useState<string[]>([]);
  
  const [totalBudgetRange, setTotalBudgetRange] = useState({ min: 0, max: 0 });
  const [totalDays, setTotalDays] = useState(0);
  const [appliedNotification, setAppliedNotification] = useState(false);

  // Compute values dynamically
  useEffect(() => {
    const pType = projectTypes.find(p => p.id === selectedType) || projectTypes[0];
    const scale = scales.find(s => s.id === selectedScale) || scales[0];
    
    // Base Calculations
    let budgetMin = pType.baseBudget * scale.multiplier;
    let days = pType.baseDays + scale.daysAdded;

    // Sum integrations
    selectedIntegrations.forEach(id => {
      const integration = integrations.find(i => i.id === id);
      if (integration) {
        budgetMin += integration.price;
        days += integration.daysAdded;
      }
    });

    // Min and Max Budget Range (approx +/- 15%)
    setTotalBudgetRange({
      min: Math.round(budgetMin * 0.9),
      max: Math.round(budgetMin * 1.15)
    });
    setTotalDays(days);
  }, [selectedType, selectedScale, selectedIntegrations]);

  const handleToggleIntegration = (id: string) => {
    if (selectedIntegrations.includes(id)) {
      setSelectedIntegrations(selectedIntegrations.filter(item => item !== id));
    } else {
      setSelectedIntegrations([...selectedIntegrations, id]);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
  };

  const handleApply = () => {
    const pType = projectTypes.find(p => p.id === selectedType)?.name;
    const scale = scales.find(s => s.id === selectedScale)?.name;
    const activeIntegrations = selectedIntegrations
      .map(id => integrations.find(i => i.id === id)?.name)
      .filter(Boolean)
      .join(', ');

    const details = `PROYEK: ${pType} | SKALA: ${scale} | INTEGRASI: ${activeIntegrations || 'Tidak ada'} | ESTIMASI WAKTU: ${totalDays} hari | ESTIMASI BIAYA: ${formatCurrency(totalBudgetRange.min)} - ${formatCurrency(totalBudgetRange.max)}`;
    
    onApplyPlan(details);
    setAppliedNotification(true);
    setTimeout(() => setAppliedNotification(false), 3000);

    // Smooth scroll to contact form
    const formEl = document.querySelector('#kontak');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="estimator" className="py-24 bg-white relative">
      <div className="container mx-auto px-6 max-w-5xl">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-100 text-brand-orange text-xs font-bold uppercase tracking-widest">
            <Calculator className="w-4 h-4" />
            <span>Smart Estimator</span>
          </div>
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Rancang Estimasi Solusi Anda
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Gunakan simulator pintar ini untuk menyusun kebutuhan digital Anda. Dapatkan rekomendasi teknologi, durasi kerja, dan kisaran biaya secara transparan.
          </p>
        </div>

        {/* Calculator Card Container */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-3xl overflow-hidden shadow-xl grid lg:grid-cols-12">
          
          {/* Inputs Section */}
          <div className="p-8 lg:p-12 lg:col-span-7 space-y-8 bg-white border-r border-slate-100">
            {/* 1. Project Type Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                1. Tipe Aplikasi / Proyek
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {projectTypes.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedType(t.id)}
                    className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                      selectedType === t.id
                        ? 'border-brand-orange bg-orange-50/20 shadow-sm'
                        : 'border-slate-200 hover:border-slate-350 bg-white'
                    }`}
                  >
                    <span className={`block font-bold text-sm ${selectedType === t.id ? 'text-brand-orange' : 'text-slate-800'}`}>
                      {t.name}
                    </span>
                    <span className="block text-[11px] text-slate-500 mt-1 font-mono">
                      Mulai {formatCurrency(t.baseBudget)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Scale Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                2. Skala & Kompleksitas
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {scales.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedScale(s.id)}
                    className={`p-3.5 rounded-xl text-center border transition-all cursor-pointer text-sm font-semibold ${
                      selectedScale === s.id
                        ? 'border-brand-green bg-emerald-50/20 text-brand-green shadow-sm'
                        : 'border-slate-200 hover:border-slate-350 bg-white text-slate-700'
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Integrations Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                3. Tambahan Modul Integrasi (Opsional)
              </label>
              <div className="space-y-2">
                {integrations.map(i => {
                  const isChecked = selectedIntegrations.includes(i.id);
                  return (
                    <button
                      key={i.id}
                      onClick={() => handleToggleIntegration(i.id)}
                      className={`w-full p-4 rounded-xl text-left border flex items-center justify-between transition-all cursor-pointer ${
                        isChecked
                          ? 'border-brand-orange bg-orange-50/10'
                          : 'border-slate-200 hover:border-slate-350 bg-white'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${
                          isChecked ? 'bg-brand-orange border-brand-orange text-white' : 'border-slate-300 bg-white'
                        }`}>
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <span className="text-sm font-semibold text-slate-700">{i.name}</span>
                      </div>
                      <span className="text-xs font-mono text-slate-500 font-medium">
                        +{formatCurrency(i.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Outputs / Results Section */}
          <div className="p-8 lg:p-12 lg:col-span-5 bg-slate-50 flex flex-col justify-between">
            <div className="space-y-8">
              <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 flex items-center space-x-2">
                <Layers className="w-4.5 h-4.5 text-slate-600" />
                <span>Rangkuman Rencana</span>
              </h4>

              {/* Estimated Budget */}
              <div className="space-y-1">
                <span className="text-xs text-slate-500 font-semibold block uppercase">Estimasi Anggaran Investasi:</span>
                <span className="text-2xl md:text-3xl font-black text-brand-orange tracking-tight block">
                  {formatCurrency(totalBudgetRange.min)}
                </span>
                <span className="text-xs text-slate-400 font-medium block">
                  s.d. {formatCurrency(totalBudgetRange.max)} (Prakiraan Awal)
                </span>
              </div>

              {/* Estimated Duration */}
              <div className="flex items-center space-x-3 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                <div className="w-10 h-10 bg-emerald-50 text-brand-green rounded-xl flex items-center justify-center shrink-0 border border-emerald-100">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Target Waktu Rilis:</span>
                  <span className="text-sm font-bold text-slate-800">
                    &plusmn; {totalDays} Hari Kerja ({Math.ceil(totalDays / 5)} Minggu)
                  </span>
                </div>
              </div>

              {/* Technology Recommendation */}
              <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm space-y-2">
                <div className="flex items-center space-x-2 text-slate-800 font-bold text-xs uppercase tracking-wider">
                  <Cpu className="w-4 h-4 text-brand-orange" />
                  <span>Rekomendasi Tech Stack:</span>
                </div>
                <p className="text-xs text-slate-600 font-mono leading-relaxed">
                  {projectTypes.find(p => p.id === selectedType)?.recommendedStack}
                </p>
              </div>

              {/* Notice */}
              <div className="flex items-start space-x-2 text-[11px] text-slate-500 bg-amber-50 border border-amber-100 p-3 rounded-xl leading-relaxed">
                <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>Rencana ini bersifat prakiraan awal. Anggaran final akan ditentukan setelah pertemuan penajaman kebutuhan bersama tim teknis kami.</span>
              </div>
            </div>

            {/* Action Panel */}
            <div className="pt-8">
              <button
                onClick={handleApply}
                className="w-full py-4 bg-brand-green hover:bg-emerald-650 text-white font-extrabold rounded-xl transition-all shadow-lg shadow-emerald-200 active:scale-95 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Ajukan Rencana Ini</span>
                <ArrowRight className="w-4.5 h-4.5" />
              </button>
              
              {appliedNotification && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs text-center text-brand-orange font-bold mt-3"
                >
                  ✓ Rencana tersalin! Silakan lengkapi formulir kontak Anda.
                </motion.p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
