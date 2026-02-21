import React, { createContext, useCallback, useContext, useState } from 'react';
import type { CardData } from '@/components/swipe-card';

type SwipeContextType = {
  likes: CardData[];
  addLike: (card: CardData) => void;
};

const SwipeContext = createContext<SwipeContextType | null>(null);

export function SwipeProvider({ children }: { children: React.ReactNode }) {
  const [likes, setLikes] = useState<CardData[]>([]);

  const addLike = useCallback((card: CardData) => {
    setLikes((prev) => [...prev, card]);
  }, []);

  return (
    <SwipeContext.Provider value={{ likes, addLike }}>
      {children}
    </SwipeContext.Provider>
  );
}

export function useSwipe() {
  const ctx = useContext(SwipeContext);
  if (!ctx) throw new Error('useSwipe must be used within SwipeProvider');
  return ctx;
}
