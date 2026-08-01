import { useState } from 'react';
import { ConfigProvider } from './context/ConfigContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PublicWeb } from './pages/PublicWeb';
import { Login } from './pages/admin/Login';
import { AdminDashboard } from './pages/admin/AdminDashboard';

function AppContent() {
  const { user, loading } = useAuth();
  const [view, setView] = useState<'public' | 'admin'>('public');

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white text-sm">
        <div className="flex items-center space-x-3">
          <div className="w-6 h-6 border-2 border-rose-500 border-t-transparent rounded-full animate-spin" />
          <span>Inicializando plataforma...</span>
        </div>
      </div>
    );
  }

  if (view === 'admin') {
    if (!user) {
      return (
        <Login
          onBackToWeb={() => setView('public')}
          onLoginSuccess={() => setView('admin')}
        />
      );
    }
    return <AdminDashboard onGoToPublicWeb={() => setView('public')} />;
  }

  return <PublicWeb onNavigateAdmin={() => setView('admin')} />;
}

export default function App() {
  return (
    <ConfigProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ConfigProvider>
  );
}
