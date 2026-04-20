import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Added Import
import {
  ShieldCheck, Camera, Check, Thermometer,
  CloudRain, History, Waves, Zap,
  ArrowRight,
} from 'lucide-react';

const FieldAction = () => {
  // 2. Initialize Navigate Hook
  const navigate = useNavigate();

  const [actions] = useState({
    variety: true,
    aws: true,
    mulching: false,
    drip: 0.75
  });

  return (
    <div className="min-h-screen bg-[#F0F4F2] font-sans text-slate-900 pb-20">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-emerald-100">

      </nav>

      <main className="max-w-[1200px] mx-auto px-6 py-10">
        {/* Header Section */}
        <header className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-emerald-800 text-white p-1.5 rounded-lg shadow-lg shadow-emerald-900/10">
                  <ShieldCheck size={20} />
                </div>
                <span className="font-black tracking-tighter text-emerald-900 text-xl">TRUSTOS</span>
              </div>
            </div>
           <h1 className="text-3xl md:text-5xl font-black text-[#1e293b] tracking-tight">
            Field Action <span className="text-[#1a5d1a]"> & Confirmation</span>
          </h1>
            <p className="text-slate-500 max-w-lg mt-4 text-lg font-medium">
              Verify all infrastructure and environmental parameters to activate
              <span className="text-emerald-600 font-bold"> continuous satellite and sensor monitoring.</span>
            </p>
          </div>
          <div className="flex gap-4">
            <div className="bg-white p-5 rounded-[2rem] shadow-xl border border-white flex items-center gap-4">
              <div className="bg-orange-50 p-2 rounded-xl text-orange-500">
                <Thermometer size={24} />
              </div>
              <div>
                <p className="text-2xl font-black italic tracking-tighter">28.4°C</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ambient</p>
              </div>
            </div>
            <div className="bg-white p-5 rounded-[2rem] shadow-xl border border-white flex items-center gap-4">
              <div className="bg-blue-50 p-2 rounded-xl text-blue-500">
                <CloudRain size={24} />
              </div>
              <div>
                <p className="text-2xl font-black italic tracking-tighter">62%</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Moisture</p>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* COLUMN 1: CROP HISTORY & QUALITY */}
          <div className="lg:col-span-3 space-y-6">
            <section className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-200">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-emerald-50 p-2 rounded-lg text-emerald-700">
                  <History size={18} />
                </div>
                <h2 className="font-black text-xs uppercase tracking-widest text-slate-400">Crop History</h2>
              </div>
              <div className="space-y-4">
                {[
                  { year: 'Year 1', crop: 'Watermelon' },
                  { year: 'Year 2', crop: 'Cabbage' },
                  { year: 'Year 3', crop: 'Paddy' },
                ].map((h, i) => (
                  <div key={i} className="p-5 rounded-[1.5rem] bg-slate-50 border border-slate-100 group hover:border-emerald-200 transition-colors">
                    <p className="text-[10px] font-black text-emerald-600 uppercase mb-1 tracking-wider">{h.year}</p>
                    <p className="font-bold text-slate-800 text-lg">{h.crop}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-emerald-900 rounded-[2.5rem] p-8 shadow-xl text-white">
              <div className="flex items-center gap-3 mb-6">
                <Waves size={20} className="text-emerald-400" />
                <h2 className="font-black text-xs uppercase tracking-widest text-emerald-300">Water Quality</h2>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl flex items-center justify-between">
                <span className="font-black italic text-lg">Medium <span className="text-emerald-400">(Opt)</span></span>
                <div className="bg-emerald-500 rounded-full p-1"><Check size={14} /></div>
              </div>
            </section>
          </div>

          {/* COLUMN 2: FIELD ACTION (THE CORE) */}
          <div className="lg:col-span-5">
            <section className="bg-white rounded-[3rem] p-8 shadow-2xl border border-white h-full">
              <div className="relative rounded-[2.5rem] overflow-hidden mb-8 group shadow-inner">
                <img
                  src="https://images.unsplash.com/photo-1594771804886-a933bb2d609b?auto=format&fit=crop&q=80&w=800"
                  className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-1000"
                  alt="Field Activity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3 bg-white/10 backdrop-blur-xl px-5 py-3 rounded-2xl border border-white/20 text-white text-xs font-black tracking-tighter">
                  <Camera size={16} className="text-emerald-400" /> REFERENCE ACTIVITY : PLOT ID #73291
                </div>
              </div>

              <div className="space-y-10 px-2">
                {/* Variety Toggle */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-black text-xl text-slate-800 tracking-tight">Variety selected</h3>
                    <p className="text-sm text-slate-400 font-bold uppercase tracking-tighter mt-1">Hybrid watermelon strain</p>
                  </div>
                  <div className="flex bg-slate-100 p-1 rounded-2xl">
                    <button className={`px-6 py-2 rounded-xl text-xs font-black transition-all ${actions.variety ? 'bg-emerald-500 text-white shadow-lg' : 'text-slate-400'}`}>YES</button>
                    <button className="px-6 py-2 rounded-xl text-xs font-black text-slate-400">NO</button>
                  </div>
                </div>

                {/* AWS Toggle */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-black text-xl text-slate-800 tracking-tight">AWS installed</h3>
                    <p className="text-sm text-slate-400 font-bold uppercase tracking-tighter mt-1">Weather connectivity</p>
                  </div>
                  <div className="flex bg-slate-100 p-1 rounded-2xl">
                    <button className={`px-6 py-2 rounded-xl text-xs font-black transition-all ${actions.aws ? 'bg-emerald-500 text-white shadow-lg' : 'text-slate-400'}`}>YES</button>
                    <button className="px-6 py-2 rounded-xl text-xs font-black text-slate-400">NO</button>
                  </div>
                </div>

                {/* Mulching Toggle */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-black text-xl text-slate-800 tracking-tight">Mulching done</h3>
                    <p className="text-sm text-slate-400 font-bold uppercase tracking-tighter mt-1">Silver-black mulch</p>
                  </div>
                  <div className="flex bg-slate-100 p-1 rounded-2xl">
                    <button className="px-6 py-2 rounded-xl text-xs font-black text-slate-400">YES</button>
                    <button className="px-6 py-2 rounded-xl text-xs font-black bg-red-500 text-white shadow-lg shadow-red-200">NO</button>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* COLUMN 3: SYSTEM CONTEXT */}
          <div className="lg:col-span-4 space-y-6 flex flex-col">
            <section className="bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden flex-grow group">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-10 border border-emerald-500/30">
                  <Zap size={14} fill="currentColor" /> Live Sensor Node V4
                </div>
                <h2 className="text-3xl font-black mb-6 italic leading-[1.1]">Atmospheric pressure and precipitation levels support optimal growth.</h2>
                <div className="flex items-center gap-3 text-slate-400 text-xs font-black uppercase tracking-tighter">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Sky Sync: Last Checked 2m ago
                </div>
              </div>
              <div className="absolute -top-20 -right-20 w-80 h-80 border-[40px] border-white/5 rounded-full group-hover:scale-110 transition-transform duration-700" />
            </section>

            <section className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-200">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-8">Active Crop & Plot</h3>
              <div className="space-y-6">
                {[
                  { l: 'Crop', v: 'Watermelon' },
                  { l: 'Cluster', v: 'Western Delta V1' },
                  { l: 'Area', v: '6.2 Hectares' },
                  { l: 'Sowing', v: 'October 16, 2023' }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-end border-b border-slate-50 pb-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">{item.l}</span>
                    <span className="text-lg font-black text-slate-800">{item.v}</span>
                  </div>
                ))}
              </div>
            </section>

            <button
              onClick={() => navigate("/host-history")} // 3. Error Fixed Here
              className="w-full bg-emerald-800 hover:bg-emerald-950 text-white font-black py-7 rounded-[2.5rem] shadow-2xl shadow-emerald-900/40 transition-all flex items-center justify-center gap-4 active:scale-95 group uppercase tracking-widest text-sm"
            >
              Confirm & Activate Monitoring
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>

        <footer className="mt-16 text-center">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">
            Proprietary Data of Agriythm Technologies Pvt Ltd
          </p>
        </footer>
      </main>
    </div>
  );
};

export default FieldAction;