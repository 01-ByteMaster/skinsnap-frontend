import { Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import AuthScreen from './pages/AuthScreen'
import Dashboard from './pages/Dashboard'
import DoctorDashboard from './pages/DoctorDashboard'
import AnalysisResult from './pages/AnalysisResult'
import RiskGuide from './pages/RiskGuide'
import NewScan from './pages/NewScan'

function App() {
  return (
    <div className="min-h-screen text-slate-800 font-sans selection:bg-brand-primary/20 selection:text-brand-primary bg-brand-secondary">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<AuthScreen />} />
        
        {/* App Routes */}
        <Route path="/patient" element={<Dashboard />} />
        <Route path="/patient/scan" element={<NewScan />} />
        <Route path="/doctor" element={<DoctorDashboard />} />
        <Route path="/analysis" element={<AnalysisResult />} />
        <Route path="/guide" element={<RiskGuide />} />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
