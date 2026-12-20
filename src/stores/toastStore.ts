import { create } from 'zustand';

export const useToastStore = create<{ message: string | null; show(m: string): void; hide(): void }>((set) => ({
  message: null,
  show: (message) => set({ message }),
  hide: () => set({ message: null }),
}));
