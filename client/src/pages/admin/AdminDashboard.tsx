import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useConfig } from '../../context/ConfigContext';
import { MenuAdmin } from './MenuAdmin';
import { CategoryAdmin } from './CategoryAdmin';
import { ReservationsAdmin } from './ReservationsAdmin';
import { SettingsAdmin } from './SettingsAdmin';
import { Utensils, Layers, Calendar, Settings, LogOut, ExternalLink, ShieldCheck, Menu as MenuIcon, X } from 'lucide-react';

interface AdminDashboardProps {
  onGoToPublicWeb: () => void;
}

type TabType = 'menu' | 'categories' | 'reservations' | 'settings';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onGoToPublicWeb }) => {
  const { user, logout } = useAuth();
  const { config } = useConfig();
  const [activeTab, setActiveTab] = useState<TabType>('menu');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const navItems = [
    { id: 'menu', label: 'Gestión de Menú', icon: Utensils },
    { id: 'categories', label: 'Categorías', icon: Layers },
    { id: 'reservations', label: 'Reservas Recibidas', icon: Calendar },
    { id: 'settings', label: 'Marca Blanca / Config', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row font-sans">
      {/* Mobile Top Navbar */}
      <div className="md:hidden bg-slate-900 text-white p-4 flex justify-between items-center border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-brand-primary" />
          <span className="font-bold text-sm">{config.name} (Admin)</span>
        </div>
        <button
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          className="p-1.5 text-slate-300 hover:text-white"
        >
          {mobileSidebarOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-40 w-64 bg-slate-900 text-slate-300 flex flex-col justify-between p-6 transform transition-transform duration-200 ease-in-out ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="space-y-6">
          {/* Header Brand */}
          <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
            {config.logoUrl ? (
              <img src={config.logoUrl} alt="Logo" className="w-9 h-9 rounded-xl object-cover" />
            ) : (
              <div className="w-9 h-9 rounded-xl bg-brand-primary/20 text-brand-primary flex items-center justify-center font-bold">
                <Utensils className="w-5 h-5" />
              </div>
            )}
            <div className="overflow-hidden">
              <h1 className="font-bold text-white text-base truncate">{config.name}</h1>
              <p className="text-xs text-slate-400">Backoffice Admin</p>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as TabType);
                    setMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all ${
                    isActive
                      ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/25 font-semibold'
                      : 'hover:bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="space-y-3 pt-6 border-t border-slate-800">
          <div className="text-xs text-slate-400">
            Sesión iniciada como: <span className="text-white font-semibold block truncate">{user?.email}</span>
          </div>

          <button
            onClick={onGoToPublicWeb}
            className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-slate-800/60 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <span>Ver Web Pública</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={logout}
            className="w-full flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {activeTab === 'menu' && <MenuAdmin />}
          {activeTab === 'categories' && <CategoryAdmin />}
          {activeTab === 'reservations' && <ReservationsAdmin />}
          {activeTab === 'settings' && <SettingsAdmin />}
        </div>
      </main>
    </div>
  );
};
