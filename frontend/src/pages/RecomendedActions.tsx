import React from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Import useNavigate
import {
    CheckCircle,
    Thermometer,
    Droplets,
    AlertTriangle,
    ShieldAlert,
    Sun,
    Activity,
    ShieldCheck
} from 'lucide-react';

const RecomendedActions: React.FC = () => {
    const navigate = useNavigate(); // 2. Initialize navigate

    return (
        <div className="min-h-screen bg-slate-50 p-4 md:p-12 lg:p-16 flex justify-center items-start">
            <div className="w-full max-w-6xl">

                {/* Desktop Header */}
                <div className="mb-10 hidden md:block">
                    <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <div className="bg-emerald-800 text-white p-1.5 rounded-lg shadow-lg shadow-emerald-900/10">
                                <ShieldCheck size={20} />
                            </div>
                            <span className="font-black tracking-tighter text-emerald-900 text-xl">TRUSTOS</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                        <Activity className="text-emerald-600" size={32} />
                        <h1 className="text-3xl md:text-5xl font-black text-[#1e293b] tracking-tight">
                            Operation <span className="text-[#1a5d1a]">Analysis</span>
                        </h1>
                    </div>
                    <p className="text-slate-500 text-lg">Real-time compliance ledger and environmental data</p>
                </div>

                {/* Main Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">

                    {/* LEFT SIDE: Status & Compliance */}
                    <div className="flex flex-col gap-6">
                        {/* Main Status Card */}
                        <div className="bg-white rounded-[2.5rem] p-10 md:p-14 text-center shadow-sm border border-slate-100 flex-grow flex flex-col justify-center items-center">
                            <div className="bg-green-600 rounded-full p-5 text-white shadow-xl shadow-green-200 mb-8">
                                <CheckCircle size={48} />
                            </div>
                            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 leading-tight">
                                All recommended actions have been confirmed.
                            </h2>
                            <p className="mt-6 text-slate-500 text-base md:text-lg leading-relaxed max-w-md">
                                Continuous monitoring is active. Your field operations are now fully synchronized with the compliance ledger.
                            </p>
                        </div>

                        {/* Compliance Transaction Card - Now Navigates to Risk Assessment */}
                        <div className="bg-emerald-900 rounded-[2rem] p-8 text-center text-white shadow-xl shadow-emerald-950/20">
                            <div className="flex justify-center mb-4">
                                <div className="bg-white/10 rounded-full p-3">
                                    <CheckCircle size={28} />
                                </div>
                            </div>
                            
                            {/* Improved Button Styling */}
                            <button 
                                onClick={() => navigate('/risk-assessment')} 
                                className="group w-full flex flex-col items-center justify-center transition-transform active:scale-95"
                            >
                                <h3 className="text-2xl font-bold mb-2 group-hover:text-emerald-200 transition-colors">
                                    Compliance Recorded
                                </h3>
                                <p className="text-[10px] md:text-xs text-emerald-300 font-mono opacity-70 tracking-wider">
                                    TRANSACTION HASH: 0x7f3e...882e
                                </p>
                                <div className="mt-4 text-[10px] uppercase font-black tracking-widest bg-white/10 px-3 py-1 rounded-full group-hover:bg-white/20">
                                    View Risk Details →
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* RIGHT SIDE: Climate & Risks */}
                    <div className="flex flex-col gap-8">

                        {/* Agroclimatic Section */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">
                                <Sun className="text-amber-500" size={18} /> Agroclimatic Conditions
                            </div>

                            {/* Atmospheric Card */}
                            <div className="bg-white rounded-3xl p-6 md:p-8 flex justify-between items-center shadow-sm border border-transparent hover:border-blue-100 transition-all group">
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-3 tracking-widest">Atmospheric</p>
                                    <div className="flex items-center gap-4">
                                        <div className="bg-blue-50 p-3 rounded-2xl text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                            <Thermometer size={28} />
                                        </div>
                                        <span className="text-4xl font-black text-slate-800 tracking-tighter">30°C</span>
                                    </div>
                                    <p className="text-sm font-medium text-slate-400 mt-3">Ambient Temperature</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-3xl font-black text-slate-700">42%</p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Humidity</p>
                                </div>
                            </div>

                            {/* Soil Microclimate Card */}
                            <div className="bg-white rounded-3xl p-6 md:p-8 flex justify-between items-center shadow-sm border border-transparent hover:border-emerald-100 transition-all group">
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-3 tracking-widest">Soil Microclimate</p>
                                    <div className="flex items-center gap-4">
                                        <div className="bg-emerald-50 p-3 rounded-2xl text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                                            <Droplets size={28} />
                                        </div>
                                        <span className="text-4xl font-black text-slate-800 tracking-tighter">35%</span>
                                    </div>
                                    <p className="text-sm font-medium text-slate-400 mt-3">Current Soil Moisture</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-3xl font-black text-slate-700">6.8</p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">PH Level</p>
                                </div>
                            </div>
                        </div>

                        {/* Risks Section */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">
                                <AlertTriangle className="text-red-500" size={18} /> Current Active Risks
                            </div>
                            <div className="bg-red-50/50 border border-red-100 rounded-3xl p-6 md:p-8 flex items-center justify-between group hover:bg-red-50 transition-all">
                                <div className="flex items-center gap-5">
                                    <div className="bg-white p-4 rounded-2xl text-red-500 shadow-sm group-hover:scale-110 transition-transform">
                                        <ShieldAlert size={28} />
                                    </div>
                                    <div>
                                        <p className="text-lg md:text-xl font-bold text-slate-800">Powdery Mildew</p>
                                        <p className="text-sm text-slate-500 font-medium">Mitigation protocols active</p>
                                    </div>
                                </div>
                                <span className="bg-red-600 text-white text-[10px] font-black px-5 py-2 rounded-full uppercase tracking-widest shadow-lg shadow-red-200">
                                    High Risk
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecomendedActions;