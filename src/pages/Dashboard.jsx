import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Plus, 
  Clock, 
  Settings, 
  LogOut, 
  Camera, 
  Upload, 
  BookOpen, 
  ChevronRight, 
  CheckCircle2, 
  Calendar, 
  Eye
} from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen flex bg-brand-secondary/40 text-slate-800">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-100 flex flex-col shrink-0">
        
        {/* Branding */}
        <div className="p-6 pb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-md bg-brand-primary flex items-center justify-center text-white font-bold text-sm">S</div>
            <span className="text-xl font-bold tracking-tight text-brand-primary">SkinSnap</span>
          </div>
          <span className="text-[10px] font-bold tracking-widest text-slate-400 ml-11 uppercase leading-none block">MEDICAL CDSS</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-1">
          <Link to="/patient" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-brand-primary text-white font-medium text-sm transition-colors">
            <LayoutDashboard size={18} />
            Dashboard
          </Link>
          <Link to="/patient/scan" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition-colors">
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

        {/* Bottom Profile Area */}
        <div className="p-4 mt-auto border-t border-slate-100">
          <div className="bg-slate-50 rounded-xl p-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">
              JD
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">John Doe</div>
              <div className="text-[10px] font-medium text-slate-500">Premium Plan</div>
            </div>
          </div>
        </div>

      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto max-h-screen">
        <div className="max-w-5xl mx-auto space-y-8">
          
          {/* Header Row */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-1">Patient Dashboard</h1>
              <p className="text-sm text-slate-500">Welcome back! Here is your latest skin health summary.</p>
            </div>
            
            {/* Outline Toggle */}
            <div className="flex bg-white rounded-lg border border-slate-200 p-1">
              <button 
                className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${activeTab === 'dashboard' ? 'bg-slate-50 text-slate-900 border border-slate-200/60 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                onClick={() => setActiveTab('dashboard')}
              >
                Dashboard
              </button>
              <button 
                className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${activeTab === 'history' ? 'bg-slate-50 text-slate-900 border border-slate-200/60 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                onClick={() => setActiveTab('history')}
              >
                History
              </button>
            </div>
          </header>

          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="dash-card p-6 flex flex-col justify-between h-40">
              <div className="text-sm font-semibold text-slate-500 mb-1">Overall Risk Stage</div>
              <div className="flex items-center justify-between">
                <div className="text-4xl font-extrabold text-brand-low tracking-tight text-green-600">Low</div>
                <div className="w-10 h-10 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
                  <CheckCircle2 size={24} />
                </div>
              </div>
              <div className="text-xs text-slate-400 font-medium italic mt-auto">Based on your latest scan data</div>
            </div>

            <div className="dash-card p-6 flex flex-col justify-between h-40">
              <div className="text-sm font-semibold text-slate-500 mb-1">Last Scan Date</div>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-extrabold text-slate-900 tracking-tight">Oct 24, 2023</div>
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Calendar size={20} />
                </div>
              </div>
              <div className="text-xs text-slate-400 font-medium italic mt-auto">4:00 PM Assessment</div>
            </div>

            <div className="dash-card p-6 flex flex-col justify-between h-40 bg-blue-50/50 border-blue-100">
              <div className="text-sm font-semibold text-brand-primary mb-1">Active Monitoring</div>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-extrabold text-brand-primary tracking-tight">2 Lesions</div>
                <div className="w-10 h-10 rounded-full bg-brand-primary text-white flex items-center justify-center shadow-lg shadow-brand-primary/20">
                  <Eye size={20} />
                </div>
              </div>
              <div className="text-xs text-slate-500 font-medium italic mt-auto">Follow-up suggested in 3 months</div>
            </div>
          </div>

          {/* New Assessment & Daily Tip Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* NEW Assessment Box */}
            <div className="dash-card p-8 lg:col-span-2">
              <h2 className="text-lg font-bold text-slate-900 mb-2">NEW Assessment</h2>
              <p className="text-sm text-slate-500 mb-8 max-w-sm">
                Ready for a check-up? Scan a lesion to get an AI-powered risk assessment.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button 
                  onClick={() => navigate('/patient/scan')}
                  className="flex flex-col items-center justify-center gap-4 py-12 px-6 border-[2px] border-dashed border-slate-200 rounded-xl hover:border-brand-primary hover:bg-brand-primary/5 transition-all text-slate-600 hover:text-brand-primary group"
                >
                  <Camera size={32} className="group-hover:scale-110 transition-transform" />
                  <span className="font-bold tracking-wide uppercase text-sm group-hover:text-brand-primary">USE CAMERA</span>
                </button>
                
                <button 
                  onClick={() => navigate('/patient/scan')}
                  className="flex flex-col items-center justify-center gap-4 py-12 px-6 border-[2px] border-dashed border-slate-200 rounded-xl hover:border-brand-primary hover:bg-brand-primary/5 transition-all text-slate-600 hover:text-brand-primary group"
                >
                  <Upload size={32} className="group-hover:scale-110 transition-transform" />
                  <span className="font-bold tracking-wide uppercase text-sm group-hover:text-brand-primary">UPLOAD PHOTO</span>
                </button>
              </div>
            </div>

            {/* Daily Tip */}
            <div className="dash-card p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-yellow-100/50 text-yellow-600 border border-yellow-200 flex items-center justify-center">
                    <BookOpen size={20} />
                  </div>
                  <h3 className="font-bold text-slate-900">Daily Tip</h3>
                </div>
                
                <div className="bg-slate-50 p-5 rounded-xl text-sm text-slate-600 leading-relaxed border border-slate-100">
                  Always apply broad-spectrum sunscreen with an SPF of at least 30, even on cloudy days. UV rays can penetrate through clouds and cause skin damage over time.
                </div>
              </div>

              <div className="flex items-center gap-2 mt-8 text-xs text-slate-400 font-medium">
                <div className="flex -space-x-1">
                  <div className="w-4 h-4 rounded-full bg-slate-200 border border-white"></div>
                  <div className="w-4 h-4 rounded-full bg-slate-300 border border-white"></div>
                </div>
                5 mins read
              </div>
            </div>

          </div>

          {/* Recent Scans */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">Recent Scans</h2>
              <a href="#" className="font-bold text-brand-primary text-sm hover:underline">View History</a>
            </div>

            <div className="space-y-3">
              {/* Scan Item 1 */}
              <div className="dash-card p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden shadow-inner border border-slate-200/50">
                    <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop" alt="Lesion thumbnail" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Left Forearm Mole</h4>
                    <p className="text-xs font-medium text-slate-500 mt-1">Date: 16-02-26 • Time: 4:00 PM</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden sm:block px-3 py-1 rounded-full border border-red-200 text-red-600 text-xs font-bold leading-none bg-red-50">
                    High Risk
                  </div>
                  <button className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:border-slate-300 group-hover:bg-white transition-colors">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              {/* Scan Item 2 */}
              <div className="dash-card p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden shadow-inner border border-slate-200/50">
                    <div className="w-full h-full bg-orange-100 flex items-center justify-center relative">
                      {/* Abstract drawing representing a mole */}
                      <div className="absolute w-2 h-2 bg-slate-800 rounded-full left-1/3 top-1/2"></div>
                      <div className="w-full h-[1px] bg-slate-800/20 absolute top-1/2"></div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Upper Back Patch</h4>
                    <p className="text-xs font-medium text-slate-500 mt-1">Date: 16-02-26 • Time: 4:00 PM</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden sm:block px-3 py-1 rounded-full border border-green-200 text-green-600 text-xs font-bold leading-none bg-green-50">
                    Low Risk
                  </div>
                  <button className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:border-slate-300 group-hover:bg-white transition-colors">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              {/* Scan Item 3 */}
              <div className="dash-card p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden shadow-inner border border-slate-200/50">
                    <div className="w-full h-full bg-blue-100 flex items-center justify-center relative">
                      <div className="w-8 h-12 bg-blue-200 rounded border border-blue-300"></div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Right Shoulder</h4>
                    <p className="text-xs font-medium text-slate-500 mt-1">Date: 16-02-26 • Time: 4:00 PM</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden sm:block px-3 py-1 rounded-full border border-green-200 text-green-600 text-xs font-bold leading-none bg-green-50">
                    Low Risk
                  </div>
                  <button className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:border-slate-300 group-hover:bg-white transition-colors">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Footer info text inside dashboard */}
        <div className="text-center mt-12 mb-4 text-xs font-medium text-slate-400 tracking-wide">
          © {new Date().getFullYear()} SkinSnap Medical CDSS. This application provides preliminary screening and does not replace a professional clinical diagnosis.
        </div>

      </main>

    </div>
  );
}
