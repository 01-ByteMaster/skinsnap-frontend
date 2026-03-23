import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Plus, 
  Clock, 
  Settings, 
  UploadCloud, 
  Camera,
  Info
} from 'lucide-react';

export default function NewScan() {
  const navigate = useNavigate();
  const [isHovering, setIsHovering] = useState(false);

  return (
    <div className="min-h-screen flex bg-brand-secondary/40 text-slate-800">
      
      {/* Sidebar (Same structure as Dashboard) */}
      <aside className="w-64 bg-white border-r border-slate-100 flex flex-col shrink-0">
        <div className="p-6 pb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-md bg-brand-primary flex items-center justify-center text-white font-bold text-sm">S</div>
            <span className="text-xl font-bold tracking-tight text-brand-primary">SkinSnap</span>
          </div>
          <span className="text-[10px] font-bold tracking-widest text-slate-400 ml-11 uppercase leading-none block">MEDICAL CDSS</span>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          <Link to="/patient" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition-colors">
            <LayoutDashboard size={18} />
            Dashboard
          </Link>
          <Link to="/patient/scan" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-brand-primary/10 text-brand-primary font-medium text-sm transition-colors">
            <Plus size={18} />
            New Scan
          </Link>
          <Link to="/patient" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition-colors">
            <Clock size={18} />
            Scan History
          </Link>
          <Link to="/patient" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition-colors">
            <Settings size={18} />
            Settings
          </Link>
        </nav>

        <div className="p-4 mt-auto border-t border-slate-100">
          <div className="bg-slate-50 rounded-xl p-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">JD</div>
            <div>
              <div className="text-sm font-bold text-slate-900">John Doe</div>
              <div className="text-[10px] font-medium text-slate-500">Premium Plan</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Feature Area */}
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto max-h-screen flex flex-col items-center">
        
        <div className="w-full max-w-3xl text-center mb-10 mt-8">
          <h1 className="text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">Skin Analysis</h1>
          <p className="text-lg text-slate-500">
            Upload a clear, well-lit photo of the skin lesion for analysis.
          </p>
        </div>

        <div className="dash-card w-full max-w-3xl p-8 lg:p-12 flex flex-col items-center">
          
          {/* Drag & Drop Upload Zone */}
          <div 
            className={`w-full max-w-2xl border-2 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center transition-all cursor-pointer ${
              isHovering ? 'border-brand-primary bg-brand-primary/5' : 'border-slate-300 bg-slate-50'
            }`}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            onClick={() => {
              // Simulate immediate analysis jump for demo
              navigate('/analysis');
            }}
          >
            <div className="w-16 h-16 rounded-full bg-blue-100 text-brand-primary flex items-center justify-center mb-6">
              <UploadCloud size={32} />
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 mb-2">Drag & Drop Image</h3>
            <p className="text-slate-500 mb-6">
              or <span className="font-semibold text-brand-primary hover:underline">browse files</span> from your computer
            </p>
            
            <span className="text-[11px] font-bold tracking-widest text-slate-400 uppercase">
              Supported Formats: JPG, PNG, WEBP
            </span>
          </div>

          <div className="flex items-center w-full max-w-2xl my-8">
            <div className="flex-1 h-px bg-slate-200"></div>
            <span className="px-4 text-xs font-bold text-slate-400 uppercase tracking-widest">OR</span>
            <div className="flex-1 h-px bg-slate-200"></div>
          </div>

          <div className="flex items-center gap-4 w-full justify-center">
            <button className="btn-outline flex items-center gap-2">
              <Camera size={18} />
              Use Camera
            </button>
            <button 
              className="btn-primary opacity-50 cursor-not-allowed"
              disabled
            >
              Start Analysis
            </button>
          </div>

          {/* Tip Banner */}
          <div className="mt-12 w-full max-w-2xl bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex gap-4">
            <div className="text-yellow-600 shrink-0">
              <Info size={20} />
            </div>
            <p className="text-sm text-yellow-800 leading-relaxed">
              <span className="font-bold">Tip:</span> Ensure there are no shadows or hair covering the area. Hold the camera about 4-6 inches away for the best focus. This is an AI-assisted screening tool, not a medical diagnosis.
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-auto pt-10 text-xs font-medium text-slate-400 tracking-wide text-center">
          © {new Date().getFullYear()} SkinSnap Medical CDSS. This application provides preliminary screening and does not replace a professional clinical diagnosis.
        </div>

      </main>

    </div>
  );
}
