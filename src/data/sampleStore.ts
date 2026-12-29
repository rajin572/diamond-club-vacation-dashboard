import { useSyncExternalStore } from "react";

/**
 * Keeps a list in memory so that a change made on one page is there on the others until the page is reloaded.
 * Only for the design phase: the RTK Query hooks replace it.
 */
export const createSampleStore = <T extends { _id: string }>(initial: T[]) => {
  let items = initial;
  const listeners = new Set<() => void>();
  const set = (next: T[]) => {
    items = next;
    listeners.forEach((listener) => listener());
  };
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  return {
    useItems: () => useSyncExternalStore(subscribe, () => items),
    add: (...added: T[]) => set([...items, ...added]),
    addFirst: (item: T) => set([item, ...items]),
    update: (id: string, changes: Partial<T>) => set(items.map((item) => (item._id === id ? { ...item, ...changes } : item))),
    remove: (id: string) => set(items.filter((item) => item._id !== id)),
    /** Puts the item in the place of another one. */
    move: (id: string, targetId: string) => {
      const next = [...items];
      const from = next.findIndex((item) => item._id === id);
      const to = next.findIndex((item) => item._id === targetId);
      next.splice(to, 0, ...next.splice(from, 1));
      set(next);
    },
  };
};

export const newId = () => `new-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
