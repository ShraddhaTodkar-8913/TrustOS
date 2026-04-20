import { useState } from 'react';

import { 
  ShieldCheck, 
  Leaf, 
  Bug, 
  FlaskConical, 
  CheckCircle2, 
  Info, 
  ArrowRight,
  User
} from 'lucide-react';

const PreventiveActionChecklist = () => {
  const [completed, setCompleted] = useState<string[]>([]);

  const toggleTask = (id: string) => {
    setCompleted(prev => 
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  const sections = [
    {
      title: "Cultural Practices",
      subtitle: "Core field management and environmental controls.",
      icon: <Leaf className="text-emerald-600" size={20} />,
      tasks: [
        {
          id: 'crop-rot',
          name: "Crop Rotation Management",
          desc: "Ensure a minimum 3-year gap between solanaceous crops to disrupt pest life cycles.",
          tag: "Status: Active / Monitoring",
          tagColor: "bg-blue-100 text-blue-700"
        },
        {
          id: 'sanitary',
          name: "Sanitary Barrier Protocol",
          desc: "Establish footbaths and equipment sterilization zones at all primary entry points.",
        }
      ]
    },
    {
      title: "Bio-controls",
      subtitle: "Biological interventions and beneficial organism deployment.",
      icon: <Bug className="text-blue-600" size={20} />,
      tasks: [
        {
          id: 'beneficial',
          name: "Beneficial Insect Release",
          desc: "Deploy 5,000 predatory mites per acre during early flower stage.",
          tag: "Low Latency",
          tagColor: "bg-green-100 text-green-700"
        }
      ]
    },
    {
      title: "Botanicals",
      subtitle: "Phyto-based preventions and natural plant extracts.",
      icon: <FlaskConical className="text-emerald-600" size={20} />,
      tasks: [
        {
          id: 'neem',
          name: "Neem Oil Emulsion",
          desc: "Apply 5% cold-pressed neem solution during evening hours to avoid beneficial toxicity.",
          tag: "Spray advice: 4ml/litre + emulsifier wetting",
          tagColor: "bg-blue-100 text-blue-700"
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F4FAF6] to-white font-sans text-slate-900">
      {/* Top Navbar */}
      <nav className="border-b border-emerald-100 bg-white/50 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-800 rounded-lg flex items-center justify-center">
              <ShieldCheck className="text-white" size={18} />
            </div>
            <span className="font-black text-emerald-900 tracking-tight">TRUSTOS</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
             <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400">
               <User size={20} />
             </div>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Header Section */}
        <header className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-md mb-4 border border-emerald-200">
            <ShieldCheck size={14} />
            <span className="text-[10px] font-black uppercase tracking-wider">Active Prevention</span>
          </div>
          <h1 className="text-4xl font-black text-slate-900 mb-4">Preventive Action Checklist</h1>
          <p className="text-slate-500 max-w-2xl leading-relaxed">
            Implement these field-verified safety measures to ensure your crop health and maintain organic compliance standards.
          </p>
        </header>

        {/* Responsive Grid / Column */}
        <div className="space-y-10">
          {sections.map((section, idx) => (
            <div key={idx} className="group">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-emerald-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {section.icon}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800">{section.title}</h2>
                  <p className="text-sm text-slate-400">{section.subtitle}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {section.tasks.map((task) => (
                  <div 
                    key={task.id}
                    onClick={() => toggleTask(task.id)}
                    className={`cursor-pointer group relative p-6 rounded-3xl border-2 transition-all duration-300 ${
                      completed.includes(task.id) 
                      ? 'bg-emerald-50/50 border-emerald-500 shadow-sm' 
                      : 'bg-white border-transparent shadow-sm hover:border-emerald-200'
                    }`}
                  >
                    <div className="flex gap-4">
                      <div className={`mt-1 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-colors ${
                        completed.includes(task.id) ? 'bg-emerald-600 border-emerald-600' : 'border-slate-200 bg-white'
                      }`}>
                        {completed.includes(task.id) && <CheckCircle2 size={16} className="text-white" />}
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-bold transition-colors ${completed.includes(task.id) ? 'text-emerald-900' : 'text-slate-800'}`}>
                          {task.name}
                        </h3>
                        <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                          {task.desc}
                        </p>
                        
                        {task.tag && (
                          <div className={`mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-[11px] font-bold ${task.tagColor}`}>
                            <Info size={12} />
                            {task.tag}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Sticky Action Bar */}
        <div className="mt-16 bg-white p-4 rounded-[2.5rem] shadow-2xl border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="px-6 py-2">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Current Progress</p>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((step) => (
                <div key={step} className={`h-1.5 w-8 rounded-full ${step <= 3 ? 'bg-emerald-600' : 'bg-slate-100'}`} />
              ))}
            </div>
          </div>
          <button className="w-full md:w-auto px-10 py-5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-[1.8rem] flex items-center justify-center gap-3 transition-all active:scale-95 shadow-lg shadow-emerald-900/20">
            Save & Continue Report <ArrowRight size={20} />
          </button>
        </div>
      </main>
    </div>
  );
};

export default PreventiveActionChecklist;