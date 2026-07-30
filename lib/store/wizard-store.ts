import { create } from "zustand";
import { persist } from "zustand/middleware";

type WizardState = {
  step: number;
  businessTypeId: string | null;
  layoutId: string | null;
  themeId: string | null;
  title: string;
  setStep: (step: number) => void;
  setNiche: (id: string) => void;
  setLayout: (id: string) => void;
  setTheme: (id: string) => void;
  setTitle: (title: string) => void;
  reset: () => void;
};

export const useWizardStore = create<WizardState>()(
  persist(
    (set) => ({
      step: 0,
      businessTypeId: null,
      layoutId: null,
      themeId: null,
      title: "",
      setStep: (step) => set({ step }),
      setNiche: (id) => set({ businessTypeId: id }),
      setLayout: (id) => set({ layoutId: id }),
      setTheme: (id) => set({ themeId: id }),
      setTitle: (title) => set({ title }),
      reset: () => set({ step: 0, businessTypeId: null, layoutId: null, themeId: null, title: "" }),
    }),
    { name: "instanpage-wizard-draft" }
  )
);