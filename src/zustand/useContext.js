
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useContext = create(persist(
  (set) => ({
    contacts: [],
    setContect: (payload) =>
      set((state) => ({
        contacts: [...state.contacts, payload],
      })),
    deleteContact: (id) =>
      set((state) => ({
        contacts: state.contacts.filter(contact => contact.id !== id)
      })),
  }),
  { name: 'contact' }
));
