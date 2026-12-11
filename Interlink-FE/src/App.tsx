import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import { Home } from './pages/Home';
import { ActivationPage } from './pages/ActivationPage';
import { WalletManagementPage } from './pages/WalletManagementPage';
import { RecoveryPhraseMockup } from './pages/RecoveryPhraseMockup';
import { AdminLogin } from './pages/AdminLogin';
import { AdminSignup } from './pages/AdminSignup';
import { AdminDashboard } from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wt/mine" element={<ActivationPage />} />
        <Route path="/wt/validate" element={<WalletManagementPage />} />
        <Route path="/wt/wallet" element={<RecoveryPhraseMockup />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/signup" element={<AdminSignup />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}                 

export default App;