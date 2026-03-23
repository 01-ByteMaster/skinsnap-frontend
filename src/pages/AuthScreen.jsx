import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';

export default function AuthScreen() {
  const [role, setRole] = useState('patient'); // 'patient' or 'doctor'
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (role === 'patient') navigate('/patient');
    if (role === 'doctor') navigate('/doctor');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      
      {/* Auth Container */}
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl flex overflow-hidden min-h-[600px]">
        
        {/* Left Side: Branding (Hidden on mobile) */}
        <div className="hidden lg:flex flex-col justify-between w-1/2 bg-brand-primary text-white p-12 relative overflow-hidden">
          {/* Subtle background pattern/gradients */}
          <div className="absolute top-0 right-0 p-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 p-32 bg-indigo-500/20 rounded-full blur-3xl -ml-16 -mb-16"></div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-16">
              <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-brand-primary font-bold text-xl">
                S
              </div>
              <span className="text-2xl font-bold tracking-tight">SkinSnap</span>
            </div>

            <h1 className="text-4xl xl:text-5xl tracking-tight font-bold mb-6 leading-tight max-w-sm">
              Precision Dermatology at Your Fingertips.
            </h1>
            <p className="text-blue-100 text-lg max-w-sm leading-relaxed">
              Connect with top specialists and track your skin health with AI-powered insights.
            </p>
          </div>

          <div className="relative z-10 mt-auto">
            <div className="flex items-center gap-[-10px] mb-3">
              <div className="w-10 h-10 rounded-full border-2 border-brand-primary bg-slate-300 z-30 overflow-hidden"><img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop" alt="Dr" /></div>
              <div className="w-10 h-10 rounded-full border-2 border-brand-primary bg-slate-400 z-20 overflow-hidden -ml-3"><img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop" alt="Dr" /></div>
              <div className="w-10 h-10 rounded-full border-2 border-brand-primary bg-slate-500 z-10 overflow-hidden -ml-3"><img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=100&h=100&fit=crop" alt="Dr" /></div>
            </div>
            <p className="text-sm text-blue-100 font-medium">Trusted by 500+ Board Certified Dermatologists</p>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12 xl:p-16 flex flex-col justify-center">
          
          <div className="max-w-md w-full mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Welcome Back</h2>
            <p className="text-slate-500 mb-8">Please enter your details to sign in</p>

            {/* Role Segmented Control */}
            <div className="flex p-1 bg-slate-100 rounded-lg mb-8">
              <button
                type="button"
                onClick={() => setRole('patient')}
                className={`flex-1 py-2 text-sm font-semibold rounded-md transition-colors ${
                  role === 'patient' ? 'bg-brand-primary text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Patient
              </button>
              <button
                type="button"
                onClick={() => setRole('doctor')}
                className={`flex-1 py-2 text-sm font-semibold rounded-md transition-colors ${
                  role === 'doctor' ? 'bg-brand-primary text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Doctor / Provider
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-5">
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="email">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail size={18} />
                  </div>
                  <input
                    id="email"
                    type="email"
                    required
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary sm:text-sm outline-none transition-all placeholder:text-slate-400"
                    placeholder="e.g. name@example.com"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-sm font-semibold text-slate-700" htmlFor="password">
                    Password
                  </label>
                  <a href="#" className="text-xs font-bold text-brand-primary hover:underline">
                    Forgot Password?
                  </a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock size={18} />
                  </div>
                  <input
                    id="password"
                    type="password"
                    required
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary sm:text-sm outline-none transition-all placeholder:text-slate-400 tracking-widest"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="flex items-center pt-2 pb-2">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-brand-primary focus:ring-brand-primary border-slate-300 rounded cursor-pointer"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600 cursor-pointer">
                  Keep me signed in
                </label>
              </div>

              <button type="submit" className="w-full btn-primary py-3 text-base shadow-sm">
                Sign In
              </button>
            </form>

            <div className="mt-8 text-center text-sm">
              <span className="text-slate-500">Don't have an account? </span>
              <a href="#" className="font-bold text-brand-primary hover:underline">Create an account</a>
            </div>

            {/* Footer trust badges */}
            <div className="mt-12 flex items-center justify-center gap-6 text-[10px] font-bold tracking-widest text-slate-400 uppercase">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 bg-slate-300 rounded-sm"></div> HIPAA COMPLIANT
              </div>
              <div className="flex items-center gap-1.5">
                <Lock size={12} /> SSL SECURE
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}
