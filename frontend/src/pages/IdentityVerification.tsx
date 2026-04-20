import { useNavigate } from 'react-router-dom';
import { Camera, User, Phone, Fingerprint, ChevronRight, ArrowLeft, ShieldCheck } from 'lucide-react';

const IdentityVerification = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dbeafe] via-[#f0fdf4] to-[#fef3c7] p-4 md:p-8 lg:p-12 font-sans flex items-center justify-center relative selection:bg-green-100">
      <div className="w-full max-w-[1200px]">
        <header className="mb-8 px-2 md:px-0">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-emerald-800 rounded-xl flex items-center justify-center text-white"><ShieldCheck size={24} /></div>
            <span className="font-black text-emerald-900 tracking-tighter text-xl">TRUSTOS</span>
          </div>
          <h2 className="text-5xl font-bold tracking-tight text-black font-sans mt-8">
              Farmer <span className="text-[#065F46]">Authontication</span>
            </h2>
          <p className="text-slate-500 text-md md:text-base font-medium mt-1">Verify agricultural credentials for the digital ledger.</p>
        </header>

        <div className="bg-[#4ADE80] rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row gap-8 lg:gap-12 p-6 md:p-12">
          <div className="w-full md:w-1/2 flex flex-col items-center justify-center">
            <div className="relative w-full aspect-square bg-gradient-to-br from-[#d8e8d8] to-[#e8f5e8] rounded-[2rem] md:rounded-[3rem] flex flex-col items-center justify-center border-2 border-dashed border-green-300 group cursor-pointer hover:bg-[#d0e0d0] transition-all">
              <div className="bg-white p-6 rounded-full shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300">
                <Camera size={48} className="text-[#1a5d1a]" />
              </div>
              <div className="bg-[#1a5d1a] px-6 py-2 rounded-2xl shadow-md">
                <span className="text-[14px] md:text-sm font-black text-white uppercase tracking-[0.2em]">Live Scan Ready</span>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2 flex flex-col justify-center">
            <form className="space-y-5">
              <div className="space-y-4">
                <div className="group space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest text-black ml-1">Farmer Name</label>
                  <div className="relative">
                    <User size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-black group-focus-within:text-green-600 transition-colors" />
                    <input type="text" placeholder="Enter full name" className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 py-4 pl-14 pr-4 text-slate-700 outline-none transition-all focus:border-green-600 focus:bg-white focus:shadow-xl focus:shadow-green-50" />
                  </div>
                </div>
                <div className="group space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest text-black ml-1">Father's Name</label>
                  <div className="relative">
                    <User size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-black group-focus-within:text-green-600 transition-colors" />
                    <input type="text" placeholder="Enter father's name" className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 py-4 pl-14 pr-4 text-slate-700 outline-none transition-all focus:border-green-600 focus:bg-white focus:shadow-xl focus:shadow-green-50" />
                  </div>
                </div>
              </div>


              <div className="flex gap-4">
                {/* Country Code Dropdown */}
                <div className="w-32">
                  <label className="text-xs font-bold uppercase tracking-widest text-black ml-1">Code</label>
                  <div className="relative group">
                    <select className="appearance-none w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 py-4 pl-3 pr-8 text-slate-700 font-bold text-center outline-none transition-all focus:border-green-600 focus:bg-white focus:shadow-xl focus:shadow-green-50 cursor-pointer">
                      <option value="91">🇮🇳 +91</option>
                      <option value="1">🇺🇸 +1</option>
                      <option value="44">🇬🇧 +44</option>
                      <option value="61">🇦🇺 +61</option>
                      <option value="971">🇦🇪 +971</option>
                      <option value="1">🇨🇦 +1</option>
                      <option value="49">🇩🇪 +49</option>
                      <option value="33">🇫🇷 +33</option>
                      <option value="65">🇸🇬 +65</option>
                      <option value="81">🇯🇵 +81</option>
                      <option value="86">🇨🇳 +86</option>
                      <option value="55">🇧🇷 +55</option>
                    </select>
                    {/* Custom Arrow Icon */}
                    <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-green-700">
                      <span className="text-[10px]">▼</span>
                    </div>
                  </div>
                </div>

                {/* Mobile Number Input */}
                <div className="flex-1">
                  <label className="text-xs font-bold uppercase tracking-widest text-black ml-1">Mobile Number</label>
                  <div className="relative group">
                    <Phone
                      size={18}
                      className="absolute left-5 top-1/2 -translate-y-1/2 text-black group-focus-within:text-green-600 transition-colors"
                    />
                    <input
                      type="tel"
                      placeholder="98765 43210"
                      className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 py-4 pl-14 pr-4 text-slate-700 outline-none transition-all focus:border-green-600 focus:bg-white focus:shadow-xl focus:shadow-green-50"
                    />
                  </div>
                </div>
              </div>


              <div className="group space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-black ml-1">Aadhaar Number</label>
                <div className="relative">
                  <Fingerprint size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-green-600 transition-colors" />
                  <input type="text" placeholder="0000 0000 0000" className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 py-4 pl-14 pr-4 text-slate-700 outline-none tracking-[0.2em] transition-all focus:border-green-600 focus:bg-white focus:shadow-xl focus:shadow-green-50" />
                </div>
              </div>
              <div className="pt-4 space-y-4">
                <button
                  type="button"
                  onClick={() => navigate("/plot-identification")}
                  className="group w-full rounded-2xl bg-[#1e6a26] py-4 text-white font-bold shadow-lg shadow-green-200 hover:bg-[#16501c] hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                >
                  CONTINUE TO VERIFY
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="w-full text-slate-400 text-[14px] font-bold uppercase tracking-[0.3em] hover:text-green-700 transition-colors flex items-center justify-center gap-2"
                >
                  <ArrowLeft size={14} /> Back to Login
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdentityVerification;