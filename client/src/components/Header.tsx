import React from 'react';
import { useConfig } from '../context/ConfigContext';
import { useAuth } from '../context/AuthContext';
import { Utensils, Calendar, ShieldCheck, Phone, MapPin } from 'lucide-react';

interface HeaderProps {
  onOpenReservation: () => void;
  onNavigateAdmin: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenReservation, onNavigateAdmin }) => {
  const { config } = useConfig();
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm transition-colors duration-300">
      {/* Top Banner Info */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 px-4 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1.5">
              <MapPin className="w-3.5 h-3.5 text-brand-primary" />
              <span>{config.address}</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <Phone className="w-3.5 h-3.5 text-brand-primary" />
              <span>{config.phone}</span>
            </span>
          </div>
          <button
            onClick={onNavigateAdmin}
            className="flex items-center space-x-1 text-slate-400 hover:text-white transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{user ? `Panel Admin (${user.name})` : 'Acceso Backoffice'}</span>
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex justify-between items-center">
        {/* Brand Logo & Name */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          {config.logoUrl ? (
            <img
              src={config.logoUrl}
              alt={config.name}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-brand-primary/20"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center font-bold">
              <Utensils className="w-5 h-5" />
            </div>
          )}
          <div>
            <h1 className="font-bold text-xl tracking-tight text-slate-900 leading-tight">
              {config.name}
            </h1>
            <p className="text-xs text-slate-500 font-medium hidden sm:block">Menú Digital & Reservas</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onNavigateAdmin}
            className="sm:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            title="Panel Admin"
          >
            <ShieldCheck className="w-5 h-5" />
          </button>

          <button
            onClick={onOpenReservation}
            className="flex items-center space-x-2 bg-brand-primary text-white font-semibold text-sm px-4 py-2.5 rounded-full shadow-lg shadow-brand-primary/25 hover:opacity-90 active:scale-95 transition-all"
          >
            <Calendar className="w-4 h-4" />
            <span>Reservar Mesa</span>
          </button>
        </div>
      </div>
    </header>
  );
};
