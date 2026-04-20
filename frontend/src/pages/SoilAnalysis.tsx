import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, CheckCircle2, Droplets, Leaf, FileText, ChevronRight, Info } from 'lucide-react';

const SoilAnalysis = () => {
  const navigate = useNavigate();

  const [soilType, setSoilType] = useState('Black');
  const [waterQuality, setWaterQuality] = useState('Optimal');
  const [cropCondition, setCropCondition] = useState('Healthy');

  const handleNavigation = () => {
    if (navigate) {
      navigate("/cultivation-report");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dbeafe] via-[#f0fdf4] to-[#fef3c7] flex items-center justify-center p-4 md:p-8 xl:p-12 font-sans selection:bg-green-100">
      <div className="w-full max-w-[1200px] grid xl:grid-cols-[400px_1fr] bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100">

        {/* Left Side: Branding & Summary */}
        <div className="bg-[#0f3d0f] p-10 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-400/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-10">
              <div className="bg-green-500/20 p-2 rounded-xl">
                <CheckCircle2 size={20} className="text-green-400" />
              </div>
              <span className="font-bold tracking-tight text-xl">TRUST<span className="text-green-400">OS</span></span>
            </div>

            <h2 className="text-5xl font-bold tracking-tight text-white font-sans mt-8 leading-tight">
             HydroSoil <br/><span className="text-[#34D399]">Analytics</span>
            </h2>
            <p className="mt-6 text-green-100/70 text-md leading-relaxed font-medium">
              Generate comprehensive soil and water reports with decentralized analysis and crop condition assessments for precision farming.
            </p>

            <div className="mt-12 space-y-4">
              <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-md">
                <FileText className="text-green-400" size={20} />
                <span className="text-md font-medium text-green-100/80">Automated PDF Generation</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-md">
                <CheckCircle2 className="text-green-400" size={20} />
                <span className="text-md font-medium text-green-100/80">Trusted Ledger Verification</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-10 border-t border-white/10">
            <div className="flex items-center gap-2 text-green-400/80 mb-2">
              <Info size={14} />
              <span className="text-[10px] font-bold uppercase tracking-widest">System Status</span>
            </div>
            <p className="text-[11px] text-green-100/40 font-medium tracking-tight">Ledger Node: Active & Syncing</p>
          </div>
        </div>

        {/* Right Side: Interactive Form */}
        <div className="p-8 md:p-14 bg-white">
          <div className="space-y-12">
            
            {/* Section: Report Uploads */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* 1. Soil Report Upload */}
              <div className="group relative border-2 border-dashed border-slate-200 rounded-[1.5rem] p-8 text-center transition-all hover:border-emerald-500 hover:bg-emerald-50/30 cursor-pointer bg-white">
                <input type="file" accept=".pdf,.png,.jpg,.jpeg" className="absolute inset-0 opacity-0 cursor-pointer z-20" />
                <div className="bg-emerald-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <UploadCloud className="text-emerald-700" size={24} />
                </div>
                <h3 className="text-slate-800 font-bold tracking-tight text-sm">Upload Soil Report</h3>
                <p className="text-slate-400 text-[13px] mt-1 font-medium leading-relaxed">
                  Drag and drop or click to <br /> browse (PDF, PNG, JPG)
                </p>
              </div>

              {/* 2. Fertilizer Report Upload */}
              <div className="group relative border-2 border-dashed border-slate-200 rounded-[1.5rem] p-8 text-center transition-all hover:border-emerald-500 hover:bg-emerald-50/30 cursor-pointer bg-white">
                <input type="file" accept=".pdf,.png,.jpg,.jpeg" className="absolute inset-0 opacity-0 cursor-pointer z-20" />
                <div className="bg-emerald-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <UploadCloud className="text-emerald-700" size={24} />
                </div>
                <h3 className="text-slate-800 font-bold tracking-tight text-sm">Upload Fertilizer Report</h3>
                <p className="text-slate-400 text-[13px] mt-1 font-medium leading-relaxed">
                  Drag and drop or click to <br /> browse (PDF, PNG, JPG)
                </p>
              </div>
            </div>

            {/* 2. Selection Grid */}
            <div className="grid gap-10">
              {/* Soil Type - Increased Size */}
              <div className="space-y-4">
                <label className="text-sm font-bold uppercase tracking-[0.15em] text-slate-400 ml-1">Soil Type Selection</label>
                <div className="flex flex-wrap gap-4">
                  {['Black', 'Red', 'Sandy/Loam', 'Alluvial'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSoilType(type)}
                      className={`px-8 py-4 rounded-2xl text-lg font-bold border-2 transition-all duration-200 ${
                        soilType === type
                          ? 'bg-green-600 border-green-600 text-white shadow-2xl shadow-green-200 -translate-y-1'
                          : 'bg-white border-slate-100 text-slate-500 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                {/* Water Quality - Increased Size */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 ml-1">
                    <Droplets size={18} className="text-blue-500" />
                    <label className="text-sm font-bold uppercase tracking-[0.15em] text-slate-400">Water Quality</label>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5 p-2 bg-slate-50 rounded-[1.5rem] border border-slate-100">
                    {['Optimal', 'Moderate', 'Review'].map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setWaterQuality(status)}
                        className={`py-4 rounded-xl text-sm font-bold uppercase transition-all duration-200 ${
                          waterQuality === status
                            ? 'bg-white text-green-700 shadow-lg border border-slate-200 scale-[1.02]'
                            : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Crop Condition - Increased Size */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 ml-1">
                    <Leaf size={18} className="text-green-500" />
                    <label className="text-sm font-bold uppercase tracking-[0.15em] text-slate-400">Crop Condition</label>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5 p-2 bg-slate-50 rounded-[1.5rem] border border-slate-100">
                    {['Healthy', 'Monitor', 'Irrigate'].map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setCropCondition(status)}
                        className={`py-4 rounded-xl text-sm font-bold uppercase transition-all duration-200 ${
                          cropCondition === status
                            ? 'bg-white text-green-700 shadow-lg border border-slate-200 scale-[1.02]'
                            : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Action Button */}
            <div className="pt-6">
              <button
                type="button"
                onClick={handleNavigation}
                className="group w-full rounded-2xl bg-[#1e6a26] py-5 text-lg text-white font-bold shadow-2xl shadow-green-200 hover:bg-[#16501c] hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
              >
                PROCEED TO CULTIVATION REPORT
                <ChevronRight size={22} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-center text-xs text-slate-400 mt-6 font-medium">
                Verified Data Submission via <span className="text-green-600 font-bold">Trusted Ledger™</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SoilAnalysis;