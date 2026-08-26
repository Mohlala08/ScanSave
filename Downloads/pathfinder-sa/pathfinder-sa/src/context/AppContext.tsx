import React, { createContext, useContext, useMemo, useState } from 'react';
import { SubjectEntry } from '../types';
import { computeAPS, ApsResult } from '../utils/apsCalculator';

type AppContextValue = {
  subjects: SubjectEntry[];
  setSubjects: React.Dispatch<React.SetStateAction<SubjectEntry[]>>;
  apsResult: ApsResult;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [subjects, setSubjects] = useState<SubjectEntry[]>([]);
  const apsResult = useMemo(() => computeAPS(subjects), [subjects]);

  return (
    <AppContext.Provider value={{ subjects, setSubjects, apsResult }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used inside <AppProvider>');
  return ctx;
}
