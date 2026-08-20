import { create } from "zustand";
import { persist } from "zustand/middleware";

export type BusinessTypeChoice = "produk" | "jasa" | "event" | "kelas" | "campaign" | string;
export type GoalChoice = "leads" | "sales" | "booking" | "ticketing" | string;

type WizardState = {
  step: number; // 0: Step 1 (Business Type), 1: Step 2 (Goal), 2: Step 3 (Recommendations)
  businessType: BusinessTypeChoice | null;
  goal: GoalChoice | null;
  selectedTemplateId: string | null;
  businessTypeId: string | null;
  layoutId: string | null;
  themeId: string | null;
  title: string;

  setStep: (step: number) => void;
  setBusinessType: (type: BusinessTypeChoice | null) => void;
  setGoal: (goal: GoalChoice | null) => void;
  setSelectedTemplateId: (id: string | null) => void;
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
      businessType: null,
      goal: null,
      selectedTemplateId: null,
      businessTypeId: null,
      layoutId: null,
      themeId: null,
      title: "",

      setStep: (step) => set({ step }),
      setBusinessType: (businessType) => set({ businessType, businessTypeId: businessType }),
      setGoal: (goal) => set({ goal }),
      setSelectedTemplateId: (selectedTemplateId) => set({ selectedTemplateId }),
      setNiche: (id) => set({ businessTypeId: id, businessType: id }),
      setLayout: (id) => set({ layoutId: id }),
      setTheme: (id) => set({ themeId: id }),
      setTitle: (title) => set({ title }),
      reset: () =>
        set({
          step: 0,
          businessType: null,
          goal: null,
          selectedTemplateId: null,
          businessTypeId: null,
          layoutId: null,
          themeId: null,
          title: "",
        }),
    }),
    { name: "instanpage-wizard-draft" }
  )
);