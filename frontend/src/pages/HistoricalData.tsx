import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Calendar,
  TrendingUp,
  Droplets,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Camera,
  BarChart3,
  Leaf
} from 'lucide-react';

const HistoricalData = () => {
  const navigate = useNavigate();

  const cropData = [
    {
      year: '2023',
      crop: 'Rice',
      yield: '8.5 tons/ha',
      waterUsage: '1200 mm',
      location: 'Field A',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmljZXxlbnwwfHwwfHx8MA%3D%3D',
      status: 'current',
      description: 'High-yield variety with excellent grain quality'
    },
    {
      year: '2022',
      crop: 'Wheat',
      yield: '6.2 tons/ha',
      waterUsage: '850 mm',
      location: 'Field B',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=400',
      status: 'past',
      description: 'Winter crop with good disease resistance'
    },
    {
      year: '2021',
      crop: 'Maize',
      yield: '7.8 tons/ha',
      waterUsage: '950 mm',
      location: 'Field A',
      image: 'https://anantagro.in/images/mai.jpg',
      status: 'past',
      description: 'Hybrid variety with improved drought tolerance'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dbeafe] via-[#f0fdf4] to-[#fef3c7] font-sans text-slate-900">
      <main className="mx-auto max-w-[1200px] px-6 py-12">
        {/* Header Section */}
        <header className="mb-12 text-center">
          <div className="flex items-center gap-2 mb-4 justify-center">
            <div className="w-10 h-10 bg-emerald-800 rounded-xl flex items-center justify-center text-white"><ShieldCheck size={24} /></div>
            <span className="font-black text-emerald-900 tracking-tighter text-xl">TRUSTOS</span>
          </div>
           <h2 className="text-5xl font-bold tracking-tight text-black font-sans mt-8">
              Historical <span className="text-[#065F46]">Crop Insights</span>
            </h2>
          <p className="mt-4 max-w-2xl mx-auto text-slate-500 leading-relaxed font-medium text-lg">
            Last 3 years crop history: Review performance metrics, yield data, and cultivation patterns for informed decision-making.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT: Crop History Timeline */}
          <section className="lg:col-span-8">
            <div className="space-y-6">
              {cropData.map((crop, index) => (
                <div key={index} className={`relative rounded-[2.5rem] border-2 shadow-xl overflow-hidden ${
                  crop.status === 'current'
                    ? 'border-emerald-300 bg-emerald-50/50'
                    : 'border-slate-200 bg-white'
                }`}>
                  {crop.status === 'current' && (
                    <div className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                      Current Season
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
                    {/* Image Section */}
                    <div className="md:col-span-4 relative">
                      <div className="aspect-[4/3] md:aspect-[3/4] overflow-hidden">
                        <img
                          src={crop.image}
                          alt={`${crop.crop} ${crop.year}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2 shadow-lg">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} className="text-slate-600" />
                          <span className="text-sm font-bold text-slate-800">{crop.year}</span>
                        </div>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="md:col-span-8 p-6 md:p-8">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-black text-slate-900 mb-1">{crop.crop}</h3>
                          <p className="text-slate-500 text-sm leading-relaxed font-medium">{crop.description}</p>
                        </div>
                        {crop.status === 'current' && (
                          <CheckCircle2 className="text-green-500" size={24} />
                        )}
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                          <div className="flex items-center gap-2 mb-2">
                            <TrendingUp size={16} className="text-green-600" />
                            <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Yield</span>
                          </div>
                          <p className="text-lg font-bold text-slate-900">{crop.yield}</p>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                          <div className="flex items-center gap-2 mb-2">
                            <Droplets size={16} className="text-blue-600" />
                            <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Water</span>
                          </div>
                          <p className="text-lg font-bold text-slate-900">{crop.waterUsage}</p>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                          <div className="flex items-center gap-2 mb-2">
                            <MapPin size={16} className="text-orange-600" />
                            <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Field</span>
                          </div>
                          <p className="text-lg font-bold text-slate-900">{crop.location}</p>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                          <div className="flex items-center gap-2 mb-2">
                            <BarChart3 size={16} className="text-purple-600" />
                            <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Status</span>
                          </div>
                          <p className="text-lg font-bold text-slate-900 capitalize">{crop.status}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <button className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-bold transition-colors border border-slate-200">
                          <Camera size={16} />
                          View Details
                        </button>
                        <button className="flex items-center gap-2 bg-green-100 hover:bg-green-200 text-green-700 px-4 py-2 rounded-xl text-sm font-bold transition-colors border border-green-200">
                          <Leaf size={16} />
                          Analyze
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* RIGHT: Summary & Analytics */}
          <section className="lg:col-span-4 space-y-6">
            <div className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-xl">
              <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                <BarChart3 size={20} className="text-emerald-600" />
                Performance Summary
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-emerald-50 rounded-xl">
                  <span className="text-sm font-medium text-emerald-800">Average Yield</span>
                  <span className="font-bold text-emerald-900">7.1 tons/ha</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-xl">
                  <span className="text-sm font-medium text-blue-800">Water Efficiency</span>
                  <span className="font-bold text-blue-900">1.2 kg/m³</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-orange-50 rounded-xl">
                  <span className="text-sm font-medium text-orange-800">Field Utilization</span>
                  <span className="font-bold text-orange-900">85%</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-purple-50 rounded-xl">
                  <span className="text-sm font-medium text-purple-800">Crop Diversity</span>
                  <span className="font-bold text-purple-900">4 crops</span>
                </div>
              </div>
            </div>

            <div className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-xl">
              <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                <TrendingUp size={20} className="text-emerald-600" />
                Yield Trends
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">2020-2023 Growth</span>
                  <span className="font-bold text-green-600">+12.5%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3">
                  <div className="bg-green-500 h-3 rounded-full" style={{width: '75%'}}></div>
                </div>
                <p className="text-xs text-slate-500 font-medium">Consistent improvement in crop yields over the past 4 years</p>
              </div>
            </div>

            <div className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-xl">
              <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Droplets size={20} className="text-blue-600" />
                Water Quality History
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
                  <span className="text-sm font-medium text-green-800">Current Quality</span>
                  <span className="font-bold text-green-700">Excellent</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl">
                  <span className="text-sm font-medium text-blue-800">pH Level</span>
                  <span className="font-bold text-blue-700">7.2</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                  <span className="text-sm font-medium text-slate-700">TDS</span>
                  <span className="font-bold text-slate-700">450 ppm</span>
                </div>
              </div>
            </div>

            <div className="rounded-[2.5rem] border border-slate-200 bg-[#1e6a26] p-8 shadow-xl text-white hover:bg-[#16501c] transition-colors">
              <h3 className="text-lg font-bold mb-4">Complete Profile</h3>
              <p className="text-green-200 text-sm mb-6 leading-relaxed font-medium">
                Your farmer profile and crop history have been successfully recorded and verified.
              </p>
              <button
                onClick={() => navigate('/dashboard')}
                className="w-full bg-white text-green-900 font-bold py-4 rounded-2xl hover:bg-green-50 transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                View Dashboard <ArrowRight size={20} />
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default HistoricalData;