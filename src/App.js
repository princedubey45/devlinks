import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Dashboard from './pages/Dashboard';
import PublicProfile from './pages/PublicProfile';
import Toast from './components/Toast';
import './styles/global.css';

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/profile" element={<PublicProfile />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        <Toast />
      </Router>
    </AppProvider>
  );
}
