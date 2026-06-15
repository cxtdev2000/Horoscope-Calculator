import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ZiweiChart, BirthInfo } from '@/lib/ziwei/types';

interface ChartContextType {
  chart: ZiweiChart | null;
  setChart: (chart: ZiweiChart | null) => void;
  birthInfo: BirthInfo | null;
  setBirthInfo: (info: BirthInfo | null) => void;
}

const ChartContext = createContext<ChartContextType | undefined>(undefined);

export function ChartProvider({ children }: { children: React.ReactNode }) {
  const [chart, setChart] = useState<ZiweiChart | null>(null);
  const [birthInfo, setBirthInfo] = useState<BirthInfo | null>(null);

  // Optionally could persist to localStorage here
  useEffect(() => {
    const savedInfo = localStorage.getItem('tuvi_birthInfo');
    if (savedInfo) {
      try {
        setBirthInfo(JSON.parse(savedInfo));
      } catch (e) {}
    }
  }, []);

  const handleSetBirthInfo = (info: BirthInfo | null) => {
    setBirthInfo(info);
    if (info) {
      localStorage.setItem('tuvi_birthInfo', JSON.stringify(info));
    } else {
      localStorage.removeItem('tuvi_birthInfo');
    }
  };

  return (
    <ChartContext.Provider value={{ chart, setChart, birthInfo, setBirthInfo: handleSetBirthInfo }}>
      {children}
    </ChartContext.Provider>
  );
}

export function useChart() {
  const context = useContext(ChartContext);
  if (!context) throw new Error("useChart must be used within ChartProvider");
  return context;
}
