import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Sedes from './pages/Sedes';
import Caficultores from './pages/Caficultores';
import Fincas from './pages/Fincas';
import Lotes from './pages/Lotes';
import Cosechas from './pages/Cosechas';
import Compras from './pages/Compras';
import Inventario from './pages/Inventario';
import Users from './pages/Users';
import ComingSoon from './pages/ComingSoon';
import Layout from './components/Layout';

// Simple Protected Route component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return <Layout>{children}</Layout>;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes Wrapped in Layout */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/sedes" element={<ProtectedRoute><Sedes /></ProtectedRoute>} />
        <Route path="/caficultores" element={<ProtectedRoute><Caficultores /></ProtectedRoute>} />
        <Route path="/fincas" element={<ProtectedRoute><Fincas /></ProtectedRoute>} />
        <Route path="/lotes" element={<ProtectedRoute><Lotes /></ProtectedRoute>} />
        <Route path="/cosechas" element={<ProtectedRoute><Cosechas /></ProtectedRoute>} />
        <Route path="/compras" element={<ProtectedRoute><Compras /></ProtectedRoute>} />
        <Route path="/inventario" element={<ProtectedRoute><Inventario /></ProtectedRoute>} />
        <Route path="/users" element={<ProtectedRoute><Users /></ProtectedRoute>} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
