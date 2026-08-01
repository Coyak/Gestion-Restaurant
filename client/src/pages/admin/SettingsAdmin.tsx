import React, { useState } from 'react';
import { useConfig } from '../../context/ConfigContext';
import { Palette, Store, Image, Phone, MapPin, Mail, FileText, Check, Sparkles, RefreshCw } from 'lucide-react';

export const SettingsAdmin: React.FC = () => {
  const { config, updateConfig } = useConfig();
  const [formData, setFormData] = useState({
    name: config.name,
    logoUrl: config.logoUrl,
    primaryColor: config.primaryColor,
    secondaryColor: config.secondaryColor,
    address: config.address,
    phone: config.phone,
    email: config.email,
    description: config.description,
  });

  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const presets = [
    { name: 'Rose & Slate (Actual)', primary: '#e11d48', secondary: '#0f172a' },
    { name: 'Amber Gold & Espresso', primary: '#d97706', secondary: '#1c1917' },
    { name: 'Emerald Bistro & Navy', primary: '#059669', secondary: '#0f172a' },
    { name: 'Violet Gourmet & Black', primary: '#7c3aed', secondary: '#09090b' },
    { name: 'Teal Italian & Dark Charcoal', primary: '#0d9488', secondary: '#18181b' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedSuccess(false);

    try {
      await updateConfig(formData);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error('Error al guardar configuración:', err);
      alert('Error al guardar la configuración de la marca blanca.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Personalización White-Label (Marca Blanca)</h2>
        <p className="text-sm text-slate-500">
          Adapta visualmente la plataforma con los colores corporativos, logotipo y datos oficiales de tu cliente.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Preset Themes */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 text-slate-900 font-bold text-base">
            <Palette className="w-5 h-5 text-brand-primary" />
            <h3>Paleta de Colores Dinámica (CSS Theme Engine)</h3>
          </div>

          <p className="text-xs text-slate-500">
            Selecciona una combinación recomendada o elige libremente en los selectores hexadecimales.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {presets.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => setFormData({ ...formData, primaryColor: p.primary, secondaryColor: p.secondary })}
                className="p-3 border border-slate-200 rounded-xl hover:border-brand-primary text-left transition-all space-y-2 group"
              >
                <div className="flex space-x-1.5">
                  <div className="w-6 h-6 rounded-full shadow-inner" style={{ backgroundColor: p.primary }} />
                  <div className="w-6 h-6 rounded-full shadow-inner" style={{ backgroundColor: p.secondary }} />
                </div>
                <p className="text-[11px] font-semibold text-slate-700 group-hover:text-brand-primary truncate">
                  {p.name}
                </p>
              </button>
            ))}
          </div>

          {/* Color Pickers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Color Primario (Botones y Acentos)</label>
              <div className="flex items-center space-x-3">
                <input
                  type="color"
                  value={formData.primaryColor}
                  onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                  className="w-12 h-10 rounded-lg cursor-pointer border border-slate-300 p-0.5"
                />
                <input
                  type="text"
                  value={formData.primaryColor}
                  onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl uppercase font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Color Secundario (Fondo & Encabezados)</label>
              <div className="flex items-center space-x-3">
                <input
                  type="color"
                  value={formData.secondaryColor}
                  onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                  className="w-12 h-10 rounded-lg cursor-pointer border border-slate-300 p-0.5"
                />
                <input
                  type="text"
                  value={formData.secondaryColor}
                  onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl uppercase font-mono"
                />
              </div>
            </div>
          </div>

          {/* Live Preview Box */}
          <div className="mt-4 p-4 rounded-2xl bg-slate-900 text-white space-y-3 border border-slate-800">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Vista Previa en Tiempo Real de Botón Principal</span>
            </p>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">{formData.name || 'Nombre Restaurante'}</span>
              <button
                type="button"
                style={{ backgroundColor: formData.primaryColor }}
                className="text-white font-semibold text-xs px-4 py-2 rounded-full shadow-md"
              >
                Reservar Mesa
              </button>
            </div>
          </div>
        </div>

        {/* Business Identity */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 text-slate-900 font-bold text-base">
            <Store className="w-5 h-5 text-brand-primary" />
            <h3>Información e Identidad del Negocio</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Nombre del Restaurante *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">URL Logotipo *</label>
              <div className="relative">
                <Image className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="url"
                  required
                  value={formData.logoUrl}
                  onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                  className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Dirección del Local *</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Teléfono de Contacto *</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Correo Electrónico Oficial *</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Descripción Corta / Slogan *</label>
              <div className="relative">
                <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <textarea
                  rows={3}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-between items-center pt-2">
          {savedSuccess ? (
            <span className="text-emerald-600 font-semibold text-sm flex items-center space-x-1.5 animate-in fade-in">
              <Check className="w-5 h-5" />
              <span>¡Configuración White-Label aplicada correctamente!</span>
            </span>
          ) : (
            <span />
          )}

          <button
            type="submit"
            disabled={saving}
            className="bg-brand-primary text-white font-bold text-sm px-6 py-3 rounded-xl shadow-lg hover:opacity-90 active:scale-95 transition-all flex items-center space-x-2 disabled:opacity-50"
          >
            {saving ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Guardando...</span>
              </>
            ) : (
              <span>Aplicar Configuración</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
