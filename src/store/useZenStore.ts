import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ZenCard } from '../data/initialData.ts';
import { INITIAL_DATA } from '../data/initialData.ts';

interface ZenState {
    cards: ZenCard[];
    mode: 'gallery' | 'mindmap';
    setMode: (mode: 'gallery' | 'mindmap') => void;
    updateCard: (id: string, updates: Partial<ZenCard>) => void;
    updateCardPosition: (id: string, x: number, y: number) => void;
    addLink: (sourceId: string, targetId: string) => void;
    removeLink: (sourceId: string, targetId: string) => void;
    deleteCard: (id: string) => void;
    addCard: (card: ZenCard) => void;
    editingId: string | null;
    setEditingId: (id: string | null) => void;
    focusedCardId: string | null;
    setFocusedCardId: (id: string | null) => void;

    // History
    past: ZenCard[][];
    undo: () => void;
}

export const useZenStore = create<ZenState>()(
    persist(
        (set) => ({
            cards: INITIAL_DATA,
            mode: 'gallery',
            setMode: (mode) => set({ mode, editingId: null }),

            // History
            past: [],

            undo: () => set((state) => {
                if (state.past.length === 0) return {};
                const previous = state.past[state.past.length - 1];
                const newPast = state.past.slice(0, state.past.length - 1);
                return {
                    cards: previous,
                    past: newPast
                };
            }),

            updateCard: (id, updates) => set((state) => ({
                past: [...state.past, state.cards],
                cards: state.cards.map((c) => (c.id === id ? { ...c, ...updates } : c)),
            })),

            updateCardPosition: (id, x, y) => set((state) => ({
                past: [...state.past, state.cards],
                cards: state.cards.map((c) => (c.id === id ? { ...c, x, y } : c)),
            })),

            addLink: (sourceId, targetId) => set((state) => ({
                past: [...state.past, state.cards],
                cards: state.cards.map((c) => {
                    if (c.id === sourceId && !c.links.includes(targetId) && sourceId !== targetId) {
                        return { ...c, links: [...c.links, targetId] };
                    }
                    return c;
                }),
            })),

            removeLink: (sourceId, targetId) => set((state) => ({
                past: [...state.past, state.cards],
                cards: state.cards.map((c) => {
                    if (c.id === sourceId) {
                        return { ...c, links: c.links.filter(l => l !== targetId) };
                    }
                    return c;
                }),
            })),

            deleteCard: (id) => set((state) => ({
                past: [...state.past, state.cards],
                cards: state.cards.filter((c) => c.id !== id).map(c => ({
                    ...c,
                    links: c.links.filter(l => l !== id)
                })),
            })),

            addCard: (card) => set((state) => ({
                past: [...state.past, state.cards],
                cards: [...state.cards, card],
            })),

            editingId: null,
            setEditingId: (id) => set({ editingId: id }),

            focusedCardId: null,
            setFocusedCardId: (id) => set({ focusedCardId: id }),

        }),
        {
            name: 'zen-storage',
            partialize: (state) => ({ cards: state.cards }), // Only persist cards, not history/ui state
        }
    )
);
