import { useNavigate } from 'react-router-dom';
import { User, MapPin, CalendarDays, ShieldCheck, ArrowRight } from 'lucide-react';

const FarmerOnboarding = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e0f2fe] via-[#f0fdf4] to-[#fef3c7] p-4 md:p-8 flex items-center justify-center font-sans selection:bg-green-100">
      <div className="w-full max-w-[1200px] rounded-[3rem] bg-white shadow-2xl overflow-hidden grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="hidden lg:flex flex-col justify-between bg-[#0f3d0f] p-12 text-white relative overflow-hidden">
          <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-green-400/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2 backdrop-blur-md border border-white/10">
              <ShieldCheck size={24} className="text-green-400" />
              <span className="text-xs font-bold tracking-widest uppercase">Secure Registration</span>
            </div>
            <h2 className="text-5xl font-bold tracking-tight text-white font-sans mt-8">
              Farmer <span className="text-emerald-400">Onboarding</span>
            </h2>
            <p className="mt-6 text-lg text-green-100/70 leading-relaxed font-medium">
              Create a secure registration for the farmer profile before collecting identity and farm details.
            </p>
          </div>

          <div className="relative z-10 space-y-4">
            <div className="group flex items-center gap-4 rounded-3xl bg-white/5 p-4 border border-white/5 hover:bg-white/10 transition-all cursor-default">
              <div className="bg-green-500/20 p-3 rounded-2xl group-hover:scale-110 transition-transform">
                <ShieldCheck size={22} className="text-green-400" />
              </div>
              <div>
                <p className="font-bold text-sm">Verified Enrollment</p>
                <p className="text-xs text-green-100/50">Admin-only access required</p>
              </div>
            </div>
            <p className="text-[10px] text-green-100/30 uppercase tracking-[0.4em] font-bold">© 2026 Trust Ledger Systems</p>
          </div>
        </div>

        <div className="p-8 md:p-12">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-emerald-50 text-emerald-700 rounded-3xl p-3 shadow-sm">
                <User size={24} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-gray-400 font-black">Farmer Registration</p>
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 leading-tight font-sans tracking-tight">
              Register Farmer <span className="text-green-700">Profile</span>
            </h1>
            <p className="mt-4 text-slate-500 max-w-xl font-medium">Input the core registration details for the farmer before proceeding to identity verification.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); navigate('/identity'); }}>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="group space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Farm Registration ID</label>
                <div className="relative">
                  <MapPin size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-green-600 transition-colors" />
                  <input type="text" placeholder="REG-2026-001" required className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 py-4 pl-14 pr-4 text-slate-700 outline-none transition-all focus:border-green-600 focus:bg-white focus:shadow-xl focus:shadow-green-50" />
                </div>
              </div>

              <div className="group space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Registration Date</label>
                <div className="relative">
                  <CalendarDays size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-green-600 transition-colors" />
                  <input type="date" required className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 py-4 pl-14 pr-4 text-slate-700 outline-none transition-all focus:border-green-600 focus:bg-white focus:shadow-xl focus:shadow-green-50" />
                </div>
              </div>
            </div>

            <div className="group space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Farm / Project Name</label>
              <input type="text" placeholder="Green Valley Farm" required className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 py-4 px-5 text-slate-700 outline-none transition-all focus:border-green-600 focus:bg-white focus:shadow-xl focus:shadow-green-50" />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="group space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Region / District</label>
                <input type="text" placeholder="Karnataka, India" required className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 py-4 px-5 text-slate-700 outline-none transition-all focus:border-green-600 focus:bg-white focus:shadow-xl focus:shadow-green-50" />
              </div>
              <div className="group space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Assigned Admin</label>
                <input type="text" placeholder="Field Agent Name" required className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 py-4 px-5 text-slate-700 outline-none transition-all focus:border-green-600 focus:bg-white focus:shadow-xl focus:shadow-green-50" />
              </div>
            </div>

            <div className="space-y-3 pt-4">
              <button type="submit" className="group w-full rounded-2xl bg-[#1e6a26] py-4 text-white font-bold shadow-lg shadow-green-200 hover:bg-[#16501c] hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                Continue to Identity
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-center text-sm text-slate-500 font-medium">After registration, you will capture farmer identity and then proceed to farm location and report details.</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FarmerOnboarding;
