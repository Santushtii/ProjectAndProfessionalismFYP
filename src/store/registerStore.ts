import { create } from "zustand";

type RegisterState = {
  name: string;
  dob: string;
  phone: string;
  password: string;
  preference: string;

  setName: (value: string) => void;
  setDob: (value: string) => void;
  setPhone: (value: string) => void;
  setPassword: (value: string) => void;
  setPreference: (value: string) => void;
};

export const useRegisterStore =
  create<RegisterState>((set) => ({
    name: "",
    dob: "",
    phone: "",
    password: "",
    preference: "",

    setName: (name) => set({ name }),
    setDob: (dob) => set({ dob }),
    setPhone: (phone) => set({ phone }),
    setPassword: (password) =>
      set({ password }),
    setPreference: (preference) =>
      set({ preference }),
  }));