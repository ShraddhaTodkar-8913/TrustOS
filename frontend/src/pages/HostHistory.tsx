import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  Info
} from 'lucide-react';

const HostHistory = () => {
  const navigate = useNavigate();

  const auditItems = [
    { title: 'Pathogen Barrier Assessment', desc: 'Validating safety measure effective zones.', status: 'completed' },
    { title: 'Cross-Contamination Audit', desc: 'Standardized workflow and barrier integrity.', status: 'completed' },
    { title: 'Irrigation Source Testing', desc: 'Groundwater microbial and chemical analysis.', status: 'completed' },
    { title: 'Employee Hygiene Training', desc: 'All personnel trained on GHP (Good Health Practices).', status: 'completed' },
  ];

  return (
    <div className="min-h-screen bg-[#F0F7FB] text-slate-900 font-sans pb-20">
      <nav className="sticky top-0 z-50 border-b border-emerald-100 bg-white/80 backdrop-blur-md">
      </nav>

      <main className="mx-auto max-w-[1200px] px-6 pt-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 mb-8">

          {/* LEFT: Risk Meter */}
          <section className="lg:col-span-5 bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-200 flex flex-col items-center text-center">
            <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
              <div className="flex items-center gap-2">
                <div className="bg-emerald-800 text-white p-1.5 rounded-lg shadow-lg">
                  <ShieldCheck size={18} />
                </div>
                <span className="text-xl font-black tracking-tighter text-emerald-900">TRUSTOS</span>
              </div>
            </div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-red-600 border border-red-100">
              <AlertTriangle size={14} />
              <span className="text-[10px] font-black uppercase tracking-widest">High Risk Detected</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-[#1e293b] tracking-tight mb-6">
              Host <span className="text-[#1a5d1a]">History Risk</span>
            </h1>

            <div className="relative flex items-center justify-center mb-8">
              <svg className="w-64 h-32" viewBox="0 0 100 50">
                <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#f1f5f9" strokeWidth="8" strokeLinecap="round" />
                <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="url(#gradient)" strokeWidth="8" strokeDasharray="125.6" strokeDashoffset="41.4" strokeLinecap="round" />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#059669" />
                    <stop offset="50%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#dc2626" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute bottom-0 text-center">
                <span className="text-5xl font-black italic tracking-tighter">67%</span>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Risk Index</p>
              </div>
            </div>

            <p className="text-base text-slate-500 leading-relaxed max-w-sm mb-8">
              Current microbial and history safety levels indicate an elevated risk for crop integrity for the upcoming cycle.
            </p>
          </section>

          {/* RIGHT: Audit Items */}
          <section className="lg:col-span-7 flex flex-col">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-200 h-full">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-black text-slate-800">Preventive Control Plan</h2>
                  <p className="text-sm font-medium text-slate-400 uppercase tracking-widest mt-1 italic">Audit Status: Initialized</p>
                </div>
                <div className="bg-emerald-50 text-emerald-700 p-3 rounded-2xl">
                  <CheckCircle2 size={24} />
                </div>
              </div>

              <div className="space-y-4">
                {auditItems.map((item, i) => (
                  <div key={i} className="group flex items-center justify-between p-5 rounded-2xl bg-slate-50/50 border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50 transition-all cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="bg-emerald-100 text-emerald-600 p-3 rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                        <CheckCircle2 size={20} />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-slate-800">{item.title}</h3>
                        {/* INCREASED FONT SIZE HERE */}
                        <p className="text-sm md:text-base text-slate-500 font-medium leading-snug">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                    <ChevronRight size={18} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                  </div>
                ))}
              </div>

              <button
                onClick={() => navigate('/recommended-actions')}
                className="mt-8 w-full bg-emerald-900 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 shadow-xl hover:bg-slate-900 transition-all">
                Generate Full Compliance Report <ArrowRight size={18} />
              </button>
            </div>
          </section>
        </div>

        {/* BOTTOM: Help Link Footer */}
        <div className="mt-8 flex justify-center">
          <button
            className="flex items-center gap-2 bg-blue-50 text-blue-700 px-8 py-4 rounded-full text-base font-bold hover:bg-blue-100 transition-colors shadow-sm"
          >
            <Info size={18} /> Need help interpreting these risk scores?
          </button>
        </div>
      </main>
    </div>
  );
};

export default HostHistory;