import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { v4 as uuidv4 } from 'uuid'

export type Phrase = {
  id: string
  title: string
}

type Store = {
  phrases: Phrase[]
  filter: string
  add: (title: string) => void
  edit: (id: string, title: string) => void
  remove: (id: string) => void
  setFilter: (query: string) => void
}

export const usePhrasesStore = create<Store>()(
  persist(
    (set) => ({
      phrases: [],
      filter: '',

      add: (title) =>
        set((state) => ({
          phrases: [
            ...state.phrases,
            { id: uuidv4(), title: title.trim() },
          ],
        })),

      edit: (id, title) =>
        set((state) => ({
          phrases: state.phrases.map((p) =>
            p.id === id ? { ...p, title: title.trim() } : p
          ),
        })),

      remove: (id) =>
        set((state) => ({
          phrases: state.phrases.filter((p) => p.id !== id),
        })),

      setFilter: (value) => set({ filter: value }),
    }),
    {
      name: 'phrases-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ phrases: state.phrases }),
    }
  )
)
