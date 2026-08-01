import React, { createContext, useContext, useEffect, useState } from 'react';
import type { RestaurantConfig } from '../types';
import { getConfig, updateConfig as updateConfigService } from '../services/api';

interface ConfigContextType {
  config: RestaurantConfig;
  loading: boolean;
  updateConfig: (newConfig: Partial<RestaurantConfig>) => Promise<void>;
  refreshConfig: () => Promise<void>;
}

const defaultConfig: RestaurantConfig = {
  name: 'La Trattoria Bella Vista',
  logoUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=150&auto=format&fit=crop&q=80',
  primaryColor: '#e11d48',
  secondaryColor: '#0f172a',
  address: 'Av. Costanera #456, Distrito Gourmet',
  phone: '+56 9 8765 4321',
  email: 'reservas@latrattoria.com',
  description: 'Auténtica cocina italiana de autor con ingredientes seleccionados y ambiente acogedor.',
};

const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

export const ConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<RestaurantConfig>(defaultConfig);
  const [loading, setLoading] = useState<boolean>(true);

  const applyCssVariables = (primary: string, secondary: string) => {
    if (primary) {
      document.documentElement.style.setProperty('--primary-color', primary);
    }
    if (secondary) {
      document.documentElement.style.setProperty('--secondary-color', secondary);
    }
  };

  const loadConfig = async () => {
    try {
      const data = await getConfig();
      setConfig(data);
      applyCssVariables(data.primaryColor, data.secondaryColor);
    } catch (err) {
      console.warn('Backend server not reached yet, using default white-label configuration.', err);
      applyCssVariables(defaultConfig.primaryColor, defaultConfig.secondaryColor);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadConfig();
  }, []);

  const handleUpdateConfig = async (newConfig: Partial<RestaurantConfig>) => {
    try {
      const updated = await updateConfigService(newConfig);
      setConfig(updated);
      applyCssVariables(updated.primaryColor, updated.secondaryColor);
    } catch (err) {
      console.error('Error updating config:', err);
      throw err;
    }
  };

  return (
    <ConfigContext.Provider
      value={{
        config,
        loading,
        updateConfig: handleUpdateConfig,
        refreshConfig: loadConfig,
      }}
    >
      {children}
    </ConfigContext.Provider>
  );
};

export const useConfig = (): ConfigContextType => {
  const context = useContext(ConfigContext);
  if (!context) {
    throw new Error('useConfig must be used within a ConfigProvider');
  }
  return context;
};
