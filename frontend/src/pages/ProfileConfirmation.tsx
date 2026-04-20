import { useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  User, 
  LayoutGrid, 
  Maximize2, 
  Database, 
  Lock, 
  CheckCircle2, 
  AlertCircle,
  ArrowRight,
  Camera,
  MapPin,
  Phone,
  Leaf
} from 'lucide-react';

const ProfileConfirmation = () => {
  const navigate = useNavigate();

  // Data mapping from provided images
  const summaryData = [
    { label: 'Survey ID', value: '241/B Area 4', icon: <LayoutGrid size={18} />, color: 'text-emerald-600' },
    { label: 'Total Area', value: '12.5 Hectares', icon: <Maximize2 size={18} />, color: 'text-blue-600' },
    { label: 'Soil Type', value: 'Red Loamy Soil', icon: <Database size={18} />, color: 'text-orange-600' },
    { label: 'Crop Health Risk', value: 'Low Probability', icon: <AlertCircle size={18} />, color: 'text-red-500' },
  ];

  const farmerInfo = {
    name: 'Madhusudhan',
    fatherName: 'Ravi Kumar',
    mobile: '+91 98765 43210',
    aadhaar: 'XXXX XXXX 1234',
    farmName: 'Green Valley Farm',
    location: 'Karnataka, India',
    admin: 'Field Agent Sharma'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dbeafe] via-[#f0fdf4] to-[#fef3c7] font-sans text-slate-900 selection:bg-green-100">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 border-b border-emerald-100 bg-white/80 backdrop-blur-md">
      </nav>

      <main className="mx-auto max-w-[1200px] px-6 py-12">
        {/* Header Section */}
        <header className="mb-12 text-center">
             <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-800 text-white">
              <ShieldCheck size={18} />
            </div>
            <span className="text-xl font-black tracking-tighter text-emerald-900">TRUSTOS</span>
          </div>
        </div>
           <h2 className="text-5xl font-bold tracking-tight text-black font-sans mt-8">
             Profile Approval<span className="text-[#065F46]">  & Locking System</span>
            </h2>
          <br></br>
          <p className="mx-auto max-w-2xl text-slate-700 leading-relaxed">
            Profile confirmation and PDF upload: Review all farmer and farm data, upload supporting documents, and finalize the verification process before accessing crop history.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          
          {/* LEFT: Farmer Profile & Images */}
          <section className="lg:col-span-4 space-y-6">
            <div className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-md text-center hover:shadow-xl transition-shadow duration-300">
              <div className="relative mx-auto mb-6 h-32 w-32">
                <div className="h-full w-full overflow-hidden rounded-full border-4 border-emerald-500 bg-slate-100 shadow-xl">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200" alt="Farmer" className="w-full h-full object-cover" />
                </div>
                <div className="absolute bottom-1 right-1 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg border-2 border-white">
                  <CheckCircle2 size={16} />
                </div>
              </div>
              <h2 className="text-2xl font-black text-slate-900">{farmerInfo.name}</h2>
              <p className="text-md font-bold uppercase tracking-[0.2em] text-emerald-600">Verified Field Associate</p>
              
              <div className="mt-8 rounded-3xl bg-emerald-50 p-6 border border-emerald-100">
                <p className="text-[10px] font-black uppercase tracking-widest text-emerald-800 mb-1">Current Status</p>
                <p className="text-md font-medium text-emerald-700 leading-relaxed">
                  All mandatory fields in Module 1 have been validated for accuracy.
                </p>
              </div>
            </div>

            {/* Farmer Details Card */}
            <div className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-md">
              <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                <User size={20} className="text-emerald-600" />
                Farmer Details
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <User size={16} className="text-slate-500" />
                  <div>
                    <p className="text-md text-slate-500 uppercase tracking-widest">Father's Name</p>
                    <p className="font-medium">{farmerInfo.fatherName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <Phone size={16} className="text-slate-500" />
                  <div>
                    <p className="text-md text-slate-500 uppercase tracking-widest">Mobile</p>
                    <p className="font-medium">{farmerInfo.mobile}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <ShieldCheck size={16} className="text-slate-500" />
                  <div>
                    <p className="text-md text-slate-500 uppercase tracking-widest">Aadhaar</p>
                    <p className="font-medium">{farmerInfo.aadhaar}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Farm Images Gallery */}
            <div className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-md">
              <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Camera size={20} className="text-emerald-600" />
                Farm Documentation
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square rounded-xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=200" alt="Farm Layout" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-square rounded-xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&q=80&w=200" alt="Crop Field" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-square rounded-xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=200" alt="Soil Sample" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-square rounded-xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=200" alt="Irrigation" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </section>

          {/* RIGHT: Data Summary Cards */}
          <section className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {summaryData.map((item, index) => (
                <div key={index} className="group flex items-center justify-between rounded-3xl border-2 border-transparent bg-white p-6 shadow-md transition-all hover:border-emerald-200 hover:shadow-lg hover:scale-[1.02] duration-300">
                  <div className="flex items-center gap-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 ${item.color} group-hover:scale-110 transition-transform`}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{item.label}</p>
                      <p className="text-lg font-bold text-slate-800">{item.value}</p>
                    </div>
                  </div>
                  <div className="h-2 w-2 rounded-full bg-slate-100 group-hover:bg-emerald-500 transition-colors" />
                </div>
              ))}
            </div>

            {/* Farm Information Card */}
            <div className="bg-white rounded-[2.5rem] p-8 shadow-md border border-slate-200 mb-8 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                <MapPin size={20} className="text-emerald-600" />
                Farm Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                    <ShieldCheck size={16} className="text-slate-500" />
                    <div>
                      <p className="text-md text-slate-500 uppercase tracking-widest">Farm Name</p>
                      <p className="font-medium">{farmerInfo.farmName}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                    <MapPin size={16} className="text-slate-500" />
                    <div>
                      <p className="text-md text-slate-500 uppercase tracking-widest">Location</p>
                      <p className="font-medium">{farmerInfo.location}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                    <User size={16} className="text-slate-500" />
                    <div>
                      <p className="text-md text-slate-500 uppercase tracking-widest">Assigned Admin</p>
                      <p className="font-medium">{farmerInfo.admin}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                    <CheckCircle2 size={16} className="text-slate-500" />
                    <div>
                      <p className="text-md text-slate-500 uppercase tracking-widest">Status</p>
                      <p className="font-medium text-emerald-700">Verified & Ready</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* PDF Upload Section */}
            <div className="bg-white rounded-[2.5rem] p-8 shadow-md border border-slate-200 mb-8 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Database size={20} className="text-green-600" />
                Document Upload
              </h3>
              <p className="text-slate-600 mb-6 font-medium">Upload PDF documents containing farm reports, crop certificates, or additional verification details.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="group relative border-2 border-dashed border-slate-300 rounded-2xl p-6 bg-slate-50 hover:bg-green-50 hover:border-green-500 transition-all cursor-pointer">
                  <input type="file" accept=".pdf" className="absolute inset-0 opacity-0 cursor-pointer" />
                  <div className="flex flex-col items-center text-center">
                    <Database size={32} className="text-slate-400 group-hover:text-green-600 mb-3 transition-colors" />
                    <p className="font-bold text-slate-700 mb-1">Farm Report PDF</p>
                    <p className="text-md text-slate-500 font-medium">Upload soil/water analysis</p>
                  </div>
                </div>
                <div className="group relative border-2 border-dashed border-slate-300 rounded-2xl p-6 bg-slate-50 hover:bg-green-50 hover:border-green-500 transition-all cursor-pointer">
                  <input type="file" accept=".pdf" className="absolute inset-0 opacity-0 cursor-pointer" />
                  <div className="flex flex-col items-center text-center">
                    <Leaf size={32} className="text-slate-400 group-hover:text-green-600 mb-3 transition-colors" />
                    <p className="font-bold text-slate-700 mb-1">Crop Certificate PDF</p>
                    <p className="text-md text-slate-500 font-medium">Upload crop verification docs</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Final Action Area */}
            <div className="mt-8 rounded-[2.5rem] bg-[#1e6a26] p-8 text-white shadow-2xl relative overflow-hidden hover:bg-[#16501c] transition-colors">
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-2">Final Submission</h3>
                <p className="text-green-200 text-md mb-8 max-w-md font-medium">
                  By clicking below, you acknowledge that all profile and farm data is final and locked. The profile will remain read-only after confirmation.
                </p>

                <button
                  onClick={() => navigate('/crop-history')}
                  className="group flex w-full items-center justify-between rounded-2xl bg-white px-8 py-5 font-bold text-green-900 transition-all hover:bg-green-50 active:scale-95 shadow-xl"
                >
                  <span className="flex items-center gap-3">
                    <Lock size={20} /> Confirm & Lock Data
                  </span>
                  <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>

              {/* Decorative background element */}
              <div className="absolute -bottom-10 -right-10 h-64 w-64 rounded-full bg-emerald-800/50 blur-3xl" />
            </div>

            <p className="mt-6 text-center text-[10px] font-medium text-slate-400 uppercase tracking-widest">
              Blockchain Hash: 0x8b...f2a9 | Secured by TrustOS
            </p>
          </section>

        </div>
      </main>
    </div>
  );
};

export default ProfileConfirmation;