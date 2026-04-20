import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Droplets,
  Wind,
  Check,
  ArrowRight,
  GanttChartSquare,
  Sprout,
  ShieldCheck,
  Sun,
  CloudRain,
  Zap
} from 'lucide-react';

const CultivationPlanning = () => {
  const navigate = useNavigate();
  const [method, setMethod] = useState('raised');
  const [source, setSource] = useState('borewell');
  const [type, setType] = useState('drip');

  const methods = [
    { id: 'flat', label: 'Flat', icon: <GanttChartSquare size={28} />, desc: 'Traditional farming method' },
    { id: 'raised', label: 'Raised Bed', icon: <Sprout size={28} />, desc: 'Improved drainage & growth' },
    { id: 'mulch', label: 'Mulch', icon: <Wind size={28} />, desc: 'Soil moisture retention' },
    { id: 'drip_m', label: 'Drip', icon: <Droplets size={28} />, desc: 'Water-efficient irrigation' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dbeafe] via-[#f0fdf4] to-[#fef3c7] text-slate-900 font-sans p-4 md:p-10 relative selection:bg-green-100">
      <main className="max-w-6xl mx-auto">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-10 h-10 bg-emerald-800 rounded-xl flex items-center justify-center text-white">
            <ShieldCheck size={24} />
          </div>
          <span className="font-black text-emerald-900 tracking-tighter text-xl uppercase">TRUSTOS</span>
        </div>

        <header className="mb-10">
          <h2 className="text-5xl font-bold tracking-tight text-black font-sans mt-8 leading-tight">
            Integrated <br /><span className="text-[#065F46]">Cultivation System</span>
          </h2>
          <p className="mt-6 text-slate-500 max-w-xl text-lg leading-relaxed font-medium">
            Define farming methods, irrigation sources, and water optimization strategies for sustainable agriculture.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Panel: Selection Controls */}
          <section className="lg:col-span-7 bg-white rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-slate-200">

            {/* 1. Cultivation Methods - Larger Labels & Descriptions */}
            <div className="mb-10">
              <h3 className="text-xl font-bold text-slate-800 mb-6 ml-1">Cultivation Methods</h3>
              <div className="grid grid-cols-2 gap-5">
                {methods.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setMethod(item.id)}
                    className={`group relative flex flex-col items-center justify-center p-8 rounded-[2rem] border-2 transition-all duration-300 ${method === item.id
                        ? 'border-green-600 bg-green-50/50 shadow-xl shadow-green-100 -translate-y-1'
                        : 'border-slate-100 bg-slate-50 hover:border-green-200 hover:bg-white'
                      }`}
                  >
                    {method === item.id && (
                      <div className="absolute top-4 right-4 w-7 h-7 bg-green-600 rounded-full flex items-center justify-center text-white shadow-lg animate-in zoom-in">
                        <Check size={16} />
                      </div>
                    )}
                    <div className={`p-4 rounded-2xl mb-4 transition-colors ${method === item.id ? 'text-green-700 bg-white shadow-sm' : 'text-slate-400 group-hover:text-green-600'}`}>
                      {item.icon}
                    </div>
                    <span className="font-bold text-lg tracking-tight mb-1">{item.label}</span>
                    <span className="text-sm text-slate-500 font-medium px-4">{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Irrigation Selection - Larger Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-800 ml-1">Irrigation Source</h3>
                <div className="flex flex-col gap-3">
                  {['Borewell', 'Canal', 'Tank'].map((s) => (
                    <button
                      key={s}
                      onClick={() => setSource(s.toLowerCase())}
                      className={`w-full py-4 px-6 rounded-2xl font-bold text-md tracking-tight transition-all active:scale-95 ${source === s.toLowerCase()
                          ? 'bg-green-600 text-white shadow-lg shadow-green-100'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                        }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-800 ml-1">Irrigation Type</h3>
                <div className="flex flex-col gap-3">
                  {['Surface', 'Drip', 'Sprinkler'].map((t) => (
                    <button
                      key={t}
                      onClick={() => setType(t.toLowerCase())}
                      className={`w-full py-4 px-6 rounded-2xl font-bold text-md tracking-tight transition-all active:scale-95 ${type === t.toLowerCase()
                          ? 'bg-green-600 text-white shadow-lg shadow-green-100'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                        }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Right Panel: Metrics & Submit */}
          <section className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-200">
              <h3 className="text-xl font-bold text-slate-800 mb-6">Environmental Status</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-5 bg-yellow-50 rounded-2xl border border-yellow-200">
                  <div className="flex items-center gap-4">
                    <Sun className="text-yellow-600" size={28} />
                    <span className="font-bold text-slate-700 text-lg">Temperature</span>
                  </div>
                  <span className="font-extrabold text-yellow-700 text-xl">28°C</span>
                </div>
                <div className="flex items-center justify-between p-5 bg-blue-50 rounded-2xl border border-blue-200">
                  <div className="flex items-center gap-4">
                    <CloudRain className="text-blue-600" size={28} />
                    <span className="font-bold text-slate-700 text-lg">Humidity</span>
                  </div>
                  <span className="font-extrabold text-blue-700 text-xl">65%</span>
                </div>
                <div className="flex items-center justify-between p-5 bg-green-50 rounded-2xl border border-green-200">
                  <div className="flex items-center gap-4">
                    <Zap className="text-green-600" size={28} />
                    <span className="font-bold text-slate-700 text-lg">Soil Moisture</span>
                  </div>
                  <span className="font-extrabold text-green-700 text-xl tracking-tight">OPTIMAL</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-200">
              <h3 className="text-xl font-bold text-slate-800 mb-4">Yield Prediction</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <span className="text-md text-slate-500 font-bold uppercase tracking-wider">Expected Yield</span>
                  <span className="font-black text-green-700 text-3xl">45<span className="text-sm ml-1 text-slate-400">tons/ha</span></span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-4 p-1 border border-slate-100">
                  <div className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full shadow-sm" style={{ width: '85%' }}></div>
                </div>
                <p className="text-sm text-slate-400 font-medium">Verified by Agro-AI Logic</p>
              </div>
            </div>

            <div className="p-2 bg-[#1e6a26] rounded-[2.5rem] shadow-2xl group hover:bg-[#16501c] transition-all hover:scale-[1.02] active:scale-95">
              <div className="p-2 bg-[#1e6a26] rounded-[2.5rem] shadow-2xl group hover:bg-[#16501c] transition-all hover:scale-[1.01] active:scale-95">
                <button
                  onClick={() => navigate('/confirmation')}
                  className="w-full py-7 px-10 flex items-center justify-between text-white font-bold text-2xl tracking-tight font-sans"
                >
                  <span className="uppercase">Finalize Cultivation Report</span>
                  <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-emerald-500 transition-colors shadow-inner">
                    <ArrowRight size={28} />
                  </div>
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default CultivationPlanning;