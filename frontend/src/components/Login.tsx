import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Eye, EyeOff, ShieldCheck, Smartphone, Fingerprint, ChevronRight } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!adminId.trim() || password.length < 8) {
      setLoginError('Invalid credentials. Check your ID or password length.');
      return;
    }
    setLoginError('');
    navigate('/register');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f0f4f0] p-4 md:p-8 font-sans selection:bg-green-100">
      {/* Main Card */}
      <div className="mx-auto grid w-full max-w-[1100px] overflow-hidden rounded-[2.5rem] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] lg:grid-cols-12">
        
        {/* Left Panel: Brand & Info (5 cols) */}
        <div className="hidden lg:flex lg:col-span-5 flex-col justify-between bg-[#0f3d0f] p-12 text-white relative overflow-hidden">
          {/* Decorative Background Element */}
          <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-green-400/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2 backdrop-blur-md border border-white/10">
              <ShieldCheck size={24} className="text-green-400" />
              <span className="text-xs font-bold tracking-widest uppercase">System Secure</span>
            </div>
            <h1 className="mt-10 text-6xl font-black tracking-tighter">
              TRUST<span className="text-green-400">OS</span>
            </h1>
            <p className="mt-6 text-lg text-green-100/70 leading-relaxed font-medium">
              Empowering the Digital Agrarian with secure, decentralized ledger technology.
            </p>
          </div>

          <div className="relative z-10 space-y-4">
            <div className="group flex items-center gap-4 rounded-3xl bg-white/5 p-4 border border-white/5 hover:bg-white/10 transition-all cursor-default">
              <div className="bg-green-500/20 p-3 rounded-2xl group-hover:scale-110 transition-transform">
                <ShieldCheck size={22} className="text-green-400" />
              </div>
              <div>
                <p className="font-bold text-sm">Enterprise Grade</p>
                <p className="text-xs text-green-100/50">AES-256 Bit Encryption</p>
              </div>
            </div>
            <p className="text-[10px] text-green-100/30 uppercase tracking-[0.4em] font-bold">© 2026 Trust Ledger Systems</p>
          </div>
        </div>

        {/* Right Panel: Login Form (7 cols) */}
        <div className="lg:col-span-7 bg-white p-8 md:p-16 lg:px-20 lg:py-16">
          <div className="mb-12">
            <h2 className="text-4xl font-black text-slate-800 tracking-tight">
              Admin <span className="text-green-700">Access</span>
            </h2>
            <p className="mt-2 text-slate-500 font-medium">Please enter your credentials to continue.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Admin ID Field */}
            <div className="group space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Admin Email</label>
              <div className="relative">
                <User size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-green-600 transition-colors" />
                <input
                  type="email"
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  placeholder="admin@trustos.io"
                  className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 py-4 pl-14 pr-4 text-slate-700 outline-none transition-all focus:border-green-600 focus:bg-white focus:shadow-xl focus:shadow-green-50"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="group space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-green-600 transition-colors" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 py-4 pl-14 pr-14 text-slate-700 outline-none transition-all focus:border-green-600 focus:bg-white focus:shadow-xl focus:shadow-green-50"
                  required
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-green-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center px-1">
              <button type="button" className="text-xs font-bold text-green-700 hover:text-green-800 hover:underline underline-offset-4">
                Forgot Passphrase?
              </button>
              {loginError && <p className="text-xs font-bold text-red-500 animate-pulse">{loginError}</p>}
            </div>

            <button 
              type="submit" 
              className="group w-full mt-6 rounded-2xl bg-[#1e6a26] py-4 text-white font-bold shadow-lg shadow-green-200 hover:bg-[#16501c] hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              INITIALIZE LOGIN
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {/* Quick Auth Options */}
          <div className="mt-10">
            <div className="relative mb-8 text-center">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
              <span className="relative bg-white px-4 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-300">Fast Track Authentication</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-3 rounded-2xl border-2 border-slate-100 py-3.5 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-200 transition-all">
                <Smartphone size={18} className="text-green-600" /> OTP
              </button>
              <button className="flex items-center justify-center gap-3 rounded-2xl border-2 border-slate-100 py-3.5 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-200 transition-all">
                <Fingerprint size={18} className="text-green-600" /> Biometric
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;