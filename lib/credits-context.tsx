'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

type CreditsContextValue = {
  credits: number;
  addCredits: (n: number) => void;
  spendCredit: () => void;
};

const CreditsContext = createContext<CreditsContextValue | null>(null);

export function CreditsProvider({ children }: { children: ReactNode }) {
  const [credits, setCredits] = useState(3);

  const addCredits = (n: number) => setCredits((c) => c + n);
  const spendCredit = () => setCredits((c) => Math.max(0, c - 1));

  return (
    <CreditsContext.Provider value={{ credits, addCredits, spendCredit }}>
      {children}
    </CreditsContext.Provider>
  );
}

export function useCredits() {
  const ctx = useContext(CreditsContext);
  if (!ctx) throw new Error('useCredits must be used within CreditsProvider');
  return ctx;
}
