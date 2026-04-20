import { useNavigate } from 'react-router-dom';
import { 
  CheckCircle2, 
  AlertCircle, 
  Droplets, 
  Sprout, 
  Radio,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react';

const PreventiveActionChecklist = () => {
  // 1. Initialize navigate hook
  const navigate = useNavigate();

  const preventiveActions = [
    {
      category: 'Irrigation',
      icon: <Droplets className="text-blue-600" size={24} />,
      actions: [
        { task: 'Reduce watering frequency by 15%', status: 'pending' },
        { task: 'Adjust drip irrigation pressure', status: 'completed' },
        { task: 'Monitor soil moisture levels', status: 'pending' },
      ]
    },
    {
      category: 'Crop Management',
      icon: <Sprout className="text-emerald-600" size={24} />,
      actions: [
        { task: 'Apply preventive fungicide spray', status: 'pending' },
        { task: 'Prune affected branches', status: 'completed' },
        { task: 'Increase ventilation in field', status: 'pending' },
      ]
    },
    {
      category: 'Environmental Monitoring',
      icon: <Radio className="text-amber-600" size={24} />,
      actions: [
        { task: 'Increase sensor monitoring frequency', status: 'pending' },
        { task: 'Set up alarm alerts for temperature', status: 'completed' },
        { task: 'Monitor humidity patterns', status: 'pending' },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#F0F7FB] text-slate-900 font-sans p-6 lg:p-12">
      {/* Header */}
      <header className="max-w-[1200px] mx-auto mb-12">
        <nav className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-800 rounded-lg flex items-center justify-center text-white">
              <ShieldCheck size={18} />
            </div>
            <span className="font-black text-emerald-900 tracking-tighter text-xl">TRUSTOS</span>
          </div>
        </nav>

       <h1 className="text-3xl md:text-5xl font-black text-[#1e293b] tracking-tight">
            Preventive Action  <span className="text-[#1a5d1a]"> & Checklist</span>
          </h1>
        <p className="text-slate-500 max-w-2xl text-lg leading-relaxed">
          Recommended actions to mitigate identified risks and optimize crop health conditions based on real-time field data.
        </p>
      </header>

      <main className="max-w-[1200px] mx-auto">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { label: 'TOTAL ACTIONS', val: '9', color: 'text-slate-900', bg: 'bg-slate-100', icon: <TrendingUp className="text-slate-600" size={28} /> },
            { label: 'COMPLETED', val: '3', color: 'text-emerald-600', bg: 'bg-emerald-100', icon: <CheckCircle2 className="text-emerald-600" size={28} /> },
            { label: 'PENDING', val: '6', color: 'text-amber-600', bg: 'bg-amber-100', icon: <AlertCircle className="text-amber-600" size={28} /> }
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-2">{stat.label}</p>
                <p className={`text-4xl font-black ${stat.color}`}>{stat.val}</p>
              </div>
              <div className={`w-14 h-14 ${stat.bg} rounded-2xl flex items-center justify-center`}>
                {stat.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Action Categories */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-1">
          {preventiveActions.map((category, idx) => (
            <section key={idx} className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden transition-all hover:shadow-md">
              <div className="bg-slate-50/50 p-8 border-b border-slate-100 flex items-center gap-4">
                <div className="bg-white p-3 rounded-2xl shadow-sm">
                  {category.icon}
                </div>
                <h2 className="text-2xl font-black text-slate-800 tracking-tight">{category.category}</h2>
              </div>
              
              <div className="p-8 space-y-4">
                {category.actions.map((action, jdx) => (
                  <div 
                    key={jdx}
                    className={`flex items-center gap-4 p-5 rounded-2xl border transition-all cursor-pointer hover:scale-[1.01] ${
                      action.status === 'completed'
                        ? 'bg-emerald-50/30 border-emerald-100'
                        : 'bg-white border-slate-100'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      action.status === 'completed' ? 'bg-emerald-500' : 'bg-slate-100'
                    }`}>
                      <CheckCircle2 size={18} className={action.status === 'completed' ? "text-white" : "text-slate-300"} />
                    </div>
                    <span className={`font-bold flex-grow text-lg ${
                      action.status === 'completed' ? 'text-slate-400 line-through' : 'text-slate-700'
                    }`}>
                      {action.task}
                    </span>
                    <span className={`text-[10px] font-black uppercase px-4 py-1.5 rounded-full tracking-widest ${
                      action.status === 'completed'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      {action.status}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-emerald-900 rounded-[3rem] p-10 md:p-16 text-white shadow-2xl relative overflow-hidden group">
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-black mb-4 italic">Ready to Implement Actions?</h3>
            <p className="text-emerald-100/80 mb-10 max-w-xl text-lg font-medium">
              Follow the recommended checklist to ensure optimal crop health and minimize identified risks in Sector L-8.
            </p>
            <button 
              onClick={() => navigate("/field-action")}
              className="bg-white text-emerald-900 font-black px-10 py-5 rounded-[2rem] hover:bg-emerald-50 transition-all inline-flex items-center gap-3 shadow-xl active:scale-95"
            >
              Start Implementation
              <TrendingUp size={22} />
            </button>
          </div>
          {/* Decorative background circle */}
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-emerald-800 rounded-full blur-3xl opacity-50 group-hover:opacity-80 transition-opacity" />
        </div>
      </main>
    </div>
  );
};

export default PreventiveActionChecklist;