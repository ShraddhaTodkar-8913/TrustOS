import { useNavigate } from 'react-router-dom';
import { Thermometer, Maximize2, ShieldCheck } from 'lucide-react';

const RiskMonitoringDashboard = () => {
  const navigate = useNavigate();
  const plotInfo = [
    { label: 'Crop', value: 'Watermelon' },
    { label: 'Cluster', value: 'Western Delta V1' },
    { label: 'Parcels', value: '#WM-772-B' },
    { label: 'Area', value: '6.2 Hectares' },
    { label: 'Date of Sowing', value: 'October 16, 2023' },
  ];

  return (
    <div className="min-h-screen bg-[#F0F4F2] text-slate-900 font-sans p-6 lg:p-12 relative">

      <header className="max-w-7xl mx-auto mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-emerald-800 rounded-xl flex items-center justify-center text-white"><ShieldCheck size={24} /></div>
            <span className="font-black text-emerald-900 tracking-tighter text-xl">TRUSTOS</span>
          </div>
          <p className="text-emerald-700 text-xs font-bold uppercase tracking-[0.2em] mb-1">Environment Intelligence</p>
         <h1 className="text-3xl md:text-5xl font-black text-[#1e293b] tracking-tight">
            Conductive Environment  <span className="text-[#1a5d1a]"> & Risk Monitoring</span>
          </h1>
        </div>
        <div className="flex gap-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
            <div className="bg-orange-100 p-3 rounded-xl text-orange-600"><Thermometer size={24} /></div>
            <div><p className="text-2xl font-black italic">28.4°C</p><p className="text-[10px] font-bold text-slate-400 uppercase">Ambient Temp</p></div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        <section className="lg:col-span-4 bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-200">
           <div className="space-y-4">
              {plotInfo.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-3 border-b border-slate-50 last:border-0">
                  <span className="text-slate-400 text-sm font-medium">{item.label}</span>
                  <span className="text-slate-900 font-bold">{item.value}</span>
                </div>
              ))}
            </div>
            <button 
              onClick={() => navigate("/preventive-action")}
              className="w-full mt-8 bg-emerald-900 hover:bg-slate-900 text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 transition-all group"
            >
              View Risk Heatmap <Maximize2 size={18} className="group-hover:rotate-12 transition-transform" />
            </button>
        </section>

        <section className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2 relative h-80 rounded-[2.5rem] overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" alt="Field" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          </div>
        </section>
      </main>
    </div>
  );
};

export default RiskMonitoringDashboard;