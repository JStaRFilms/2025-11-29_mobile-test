import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import * as SecureStore from 'expo-secure-store';

interface GameState {
    xp: number;
    level: number;
    history: string[]; // List of found items
    addXp: (amount: number) => void;
    addToHistory: (item: string) => void;
}

export const useGameStore = create<GameState>()(
    persist(
        (set) => ({
            xp: 0,
            level: 1,
            history: [],
            addXp: (amount) => set((state) => {
                const newXp = state.xp + amount;
                const newLevel = Math.floor(newXp / 100) + 1;
                return { xp: newXp, level: newLevel };
            }),
            addToHistory: (item) => set((state) => ({ history: [...state.history, item] })),
        }),
        {
            name: 'lenslife-storage',
            storage: createJSONStorage(() => ({
                getItem: SecureStore.getItemAsync,
                setItem: SecureStore.setItemAsync,
                removeItem: SecureStore.deleteItemAsync,
            })),
        }
    )
);
