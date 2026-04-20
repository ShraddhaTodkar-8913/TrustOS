import React from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Added Import
import { 
  Bug, 
  Wind, 
  ThermometerSnowflake, 
  Droplets, 
  ArrowRight, 
  MapPin,
  AlertCircle,
  ShieldCheck
} from 'lucide-react';

const RiskAssessment: React.FC = () => {
  const navigate = useNavigate(); 
  
  const risks = [
    {
      title: 'Powdery Mildew',
      level: 'HIGH-RISK',
      percentage: 75,
      color: 'text-red-500',
      bgColor: 'bg-red-500',
      borderColor: 'border-l-red-500',
      details: [
        { icon: <Droplets size={18} />, text: 'High Rel. Humidity' },
        { icon: <ThermometerSnowflake size={18} />, text: 'Hot to Cold Cycles' }
      ]
    },
    {
      title: 'Aphids',
      level: 'MOD-HIGH RISK',
      percentage: 55,
      color: 'text-amber-500',
      bgColor: 'bg-amber-500',
      borderColor: 'border-l-amber-500',
      details: [
        { icon: <Bug size={18} />, text: 'Environment supports aphids population growth' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 lg:p-16 flex justify-center">
      <div className="w-full max-w-6xl">
        
        {/* Header Section */}
        <div className="mb-8">
          <div className="max-w-[1200px] mx-auto h-16 flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-800 text-white p-1.5 rounded-lg shadow-lg shadow-emerald-900/10">
                <ShieldCheck size={20} />
              </div>
              <span className="font-black tracking-tighter text-emerald-900 text-xl">TRUSTOS</span>
            </div>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-[#1e293b] tracking-tight">
            Risk <span className="text-[#1a5d1a]">Assessment</span> {/* Fixed Spelling */}
          </h1>
        </div>

        {/* Main Card Container */}
        <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-slate-100 mb-8">
          <div className="mb-10">
            <h2 className="text-2xl font-black text-slate-800">Conducive Environment Risk Assessment</h2>
            <div className="flex items-center gap-2 text-slate-400 mt-2 font-medium">
              <MapPin size={16} />
              <span>Cluster: Gunalli - Watermelon</span>
            </div>
          </div>

          {/* Desktop: Side-by-Side / Mobile: Stacked */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {risks.map((risk, index) => (
              <div 
                key={index} 
                className={`bg-slate-50/50 rounded-3xl p-6 border border-slate-100 border-l-4 ${risk.borderColor} relative`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-black text-slate-800">{risk.title}</h3>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded bg-white shadow-sm inline-block mt-1 ${risk.color}`}>
                      {risk.level}
                    </span>
                  </div>
                  <AlertCircle className="text-slate-300" size={20} />
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-slate-200 h-2 rounded-full mb-6">
                  <div 
                    className={`${risk.bgColor} h-2 rounded-full`} 
                    style={{ width: `${risk.percentage}%` }}
                  />
                </div>

                {/* Description/Details */}
                <div className="space-y-3">
                  {risk.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-3 text-slate-500">
                      <div className="text-blue-400">{detail.icon}</div>
                      <p className="text-base md:text-lg font-medium leading-snug">
                        {detail.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Action Button */}
          <button 
            onClick={() => navigate("/conducive-dashboard")} 
            className="w-full md:w-max md:px-12 bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-lg shadow-emerald-900/20 active:scale-95"
          >
            View Preventive Advisory <ArrowRight size={20} />
          </button>
        </div>

        {/* Footer Meta: Field View & Wind Pattern */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative h-48 rounded-[2rem] overflow-hidden group shadow-md">
            <img 
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000" 
              alt="Field View" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute bottom-4 left-6">
              <span className="text-white text-[10px] font-black uppercase tracking-widest bg-black/20 backdrop-blur-md px-3 py-1 rounded-full">
                Field View
              </span>
            </div>
          </div>

          <div className="bg-blue-400 rounded-[2rem] p-8 flex flex-col justify-center text-white shadow-md">
            <Wind size={32} className="mb-4" />
            <p className="text-[10px] font-black uppercase tracking-widest opacity-80">Wind Pattern</p>
            <h4 className="text-2xl font-black mt-1 tracking-tight">Stable (3km/h)</h4>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.3em]">
            Trust OS Design Document
          </p>
        </div>
      </div>
    </div>
  );
};

export default RiskAssessment;