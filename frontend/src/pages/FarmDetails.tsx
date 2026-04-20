import { useNavigate } from 'react-router-dom';
import { Pencil, CheckCircle2,ShieldCheck, MapPin, Ruler, TreePine, Camera } from 'lucide-react';

const FarmDetails = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dbeafe] via-[#f0fdf4] to-[#fef3c7] p-4 md:p-8 lg:p-12 font-sans flex items-center justify-center relative selection:bg-green-100">
      <div className="w-full max-w-[1200px]">
        <header className="mb-8 px-2 md:px-0 text-center md:text-left">
          <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
            <div className="w-10 h-10 bg-emerald-800 rounded-xl flex items-center justify-center text-white"><ShieldCheck size={24} /></div>
            <span className="font-black text-emerald-900 tracking-tighter text-xl">TRUSTOS</span>
          </div>
           <h2 className="text-5xl font-bold tracking-tight text-black font-sans mt-8">
              GeoPlot <span className="text-[#065F46]">Tracker</span>
            </h2>
          <p className="mt-4 text-slate-500 text-lg font-medium">Collect essential farm details including survey numbers, size, location, and land characteristics for accurate mapping and verification.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl overflow-hidden p-6 md:p-10 border border-white">
            <div className="space-y-6">
              <div className="group space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Survey No(s)</label>
                <div className="relative">
                  <input type="text" defaultValue="242/A, 242/B" className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 py-4 px-6 text-slate-700 font-bold outline-none transition-all focus:border-green-600 focus:bg-white focus:shadow-xl focus:shadow-green-50" />
                  <Pencil size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300" />
                </div>
              </div>

              <div className="group space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Farm Size (Hectares)</label>
                <div className="relative">
                  <input type="number" placeholder="12.5" className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 py-4 px-6 text-slate-700 font-bold outline-none transition-all focus:border-green-600 focus:bg-white focus:shadow-xl focus:shadow-green-50" />
                  <Ruler size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300" />
                </div>
              </div>

              <div className="group space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Location</label>
                <div className="relative">
                  <input type="text" placeholder="Village, District, State" className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 py-4 px-6 text-slate-700 font-bold outline-none transition-all focus:border-green-600 focus:bg-white focus:shadow-xl focus:shadow-green-50" />
                  <MapPin size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300" />
                </div>
              </div>

              <div className="group space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Land Type</label>
                <div className="flex flex-wrap gap-3">
                  {['Agricultural', 'Mixed', 'Forest'].map((type) => (
                    <button key={type} className="px-4 py-2 bg-slate-50 text-slate-600 rounded-xl font-bold hover:bg-green-100 hover:text-green-700 transition border border-slate-100 hover:border-green-200">
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => navigate('/report')}
                className="group w-full rounded-2xl bg-[#1e6a26] py-4 text-white font-bold shadow-lg shadow-green-200 hover:bg-[#16501c] hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 size={18} /> NEXT TO REPORT
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-white">
              <div className="h-64 w-full bg-gray-100 relative">
                <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000" alt="Satellite View" className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-white/90 rounded-xl p-2">
                  <Camera size={20} className="text-green-600" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-slate-800">Farm Layout</h3>
                <p className="text-slate-500 mt-2 font-medium">Satellite imagery showing plot boundaries and terrain.</p>
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] p-6 shadow-2xl border border-white">
              <div className="flex items-center gap-3 mb-4">
                <TreePine className="text-green-600" size={24} />
                <h3 className="font-bold text-lg text-slate-800">Land Characteristics</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-[#f9fcf9] rounded-xl">
                  <span className="text-sm font-medium text-slate-600">Soil Type</span>
                  <span className="text-sm text-green-700 font-bold">Black Cotton Soil</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-[#f9fcf9] rounded-xl">
                  <span className="text-sm font-medium text-slate-600">Elevation</span>
                  <span className="text-sm text-green-700 font-bold">450m</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-[#f9fcf9] rounded-xl">
                  <span className="text-sm font-medium text-slate-600">Slope</span>
                  <span className="text-sm text-green-700 font-bold">Gentle (2-5%)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmDetails;