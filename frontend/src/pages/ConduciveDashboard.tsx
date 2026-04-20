import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ShieldCheck,
    Wind,
    Thermometer,
    Droplets,
    Sun,
    Cloud,
    Zap,
    Waves,
    ArrowUpRight,
    Timer,
    CheckCircle2,
} from 'lucide-react';

const ConduciveDashboard: React.FC = () => {
    const navigate = useNavigate();

    const atmosphericData = [
        { label: 'Air Temp', value: '31°C', status: 'NORMAL', icon: <Thermometer className="text-rose-400" />, bg: 'bg-rose-50' },
        { label: 'Rel. Humidity', value: '91%', status: 'HIGH', icon: <Droplets className="text-blue-400" />, bg: 'bg-blue-50' },
        { label: 'Air Pressure', value: '1002 hPa', status: 'STABLE', icon: <Zap className="text-slate-400" />, bg: 'bg-slate-50' },
        { label: 'Ambient Light', value: '560 lux', status: 'OPTIMAL', icon: <Sun className="text-amber-400" />, bg: 'bg-amber-50' },
    ];

    const soilData = [
        { label: 'Soil Moisture', value: '37%', status: 'MODERATE', icon: <Waves className="text-emerald-400" />, bg: 'bg-emerald-50' },
        { label: 'Soil Temp', value: '26°C', status: 'GOOD', icon: <Thermometer className="text-lime-500" />, bg: 'bg-lime-50' },
        { label: 'Leaf Wetness', value: 'Wet 7 hrs', status: 'CRITICAL', icon: <Timer className="text-indigo-400" />, bg: 'bg-indigo-50' },
        { label: 'Wind Velocity', value: '12 km/h', status: 'MODERATE', icon: <Wind className="text-stone-400" />, bg: 'bg-stone-50' },
    ];

    return (
        <div className="min-h-screen bg-[#eef5ff] p-4 md:p-12 lg:p-16">
            <div className="max-w-7xl mx-auto">

                {/* Desktop Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
                    <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-blue-100 flex-1">
                        <div className="max-w-[1200px] mx-auto h-16 flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <div className="bg-emerald-800 text-white p-1.5 rounded-lg shadow-lg shadow-emerald-900/10">
                                    <ShieldCheck size={20} />
                                </div>
                                <span className="font-black tracking-tighter text-emerald-900 text-xl">TRUSTOS</span>
                            </div>
                        </div>
                        <h1 className="text-3xl md:text-5xl font-black text-[#1e293b] tracking-tight">
                            Conducive <span className="text-[#1a5d1a]">Environment Dashboard</span>
                        </h1><br></br>
                        <p className="text-slate-500 text-lg font-medium max-w-xl">
                            Live Real-Time Agroclimatic Conditions. Data is analyzed from high-fidelity atmospheric and soil microclimate sensors tailored for precision farming.
                        </p>
                    </div>

                    {/* Top Status Quick Card */}
                    <div className="hidden lg:flex bg-emerald-800 rounded-[2.5rem] p-8 text-white w-80 flex-col justify-between shadow-xl shadow-emerald-900/20">
                        <div className="bg-white/20 self-start p-3 rounded-2xl">
                            <CheckCircle2 size={32} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold">Compliance Active</h3>
                            <p className="text-emerald-300 text-xs font-mono mt-2 opacity-80">TX: 0x7f...882e</p>
                        </div>
                    </div>
                </div>

                {/* Data Grids */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
                    <div className="space-y-6">
                        <div className="flex items-center justify-between px-2">
                            <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Atmospheric</h2>
                            <Cloud className="text-blue-400" size={18} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {atmosphericData.map((item, i) => (
                                <DataCard key={i} {...item} />
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-center justify-between px-2">
                            <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Soil & Crop Microclimate</h2>
                            <ShieldCheck className="text-emerald-500" size={18} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {soilData.map((item, i) => (
                                <DataCard key={i} {...item} />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Navigation */}
                <div className="flex justify-center md:justify-end">
                    <button
                        onClick={() => navigate('/risk-assessment')}
                        className="w-full md:w-auto bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-5 px-12 rounded-2xl flex items-center justify-center gap-4 transition-all shadow-lg group"
                    >
                        View Risk Assessment
                        <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                </div>
            </div>
        </div>
    );
};

// Reusable Data Card Component with Increased Status Size
const DataCard = ({ label, value, status, icon, bg }: any) => (
    <div className="bg-white p-6 rounded-[1.8rem] border border-blue-50 shadow-sm hover:shadow-md transition-shadow group">
        <div className="flex justify-between items-start mb-4">
            <div className={`${bg} p-3 rounded-xl transition-transform group-hover:scale-110`}>
                {icon}
            </div>
            
            {/* UPDATED: Increased status font size and added background badge styling */}
            <span className="text-[10px] md:text-xs font-black text-slate-500 bg-slate-100 px-3 py-1 rounded-full tracking-tighter uppercase">
                {status}
            </span>
        </div>
        <h4 className="text-3xl font-black text-slate-800 tracking-tighter">{value}</h4>
        <p className="text-sm font-bold text-slate-400 mt-1 uppercase tracking-wider">{label}</p>
    </div>
);

export default ConduciveDashboard;