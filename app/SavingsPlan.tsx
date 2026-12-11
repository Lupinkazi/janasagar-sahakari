"use client";

import "./savings-plan-switch.css";

import { createContext, useContext, useId, useLayoutEffect, useState, type ReactNode } from "react";

export type SavingsPlanKind = "savings" | "loans";

type SavingsPlanContextValue = {
  plan: SavingsPlanKind;
  setPlan: (plan: SavingsPlanKind) => void;
};

const SavingsPlanContext = createContext<SavingsPlanContextValue | null>(null);

export function SavingsPlanProvider({ children }: { children: ReactNode }) {
  const [plan, setPlan] = useState<SavingsPlanKind>("savings");

  useLayoutEffect(() => {
    // Enter at the plan selector, unless the link targets a specific section.
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <SavingsPlanContext.Provider value={{ plan, setPlan }}>
      {children}
    </SavingsPlanContext.Provider>
  );
}

export function useSavingsPlan() {
  const context = useContext(SavingsPlanContext);
  if (!context) {
    throw new Error("useSavingsPlan must be used within SavingsPlanProvider");
  }
  return context;
}

export function SavingsPlanSelector() {
  const { plan, setPlan } = useSavingsPlan();
  const id = useId();
  const savingsId = `${id}-savings`;
  const loansId = `${id}-loans`;

  return (
    <fieldset className="savings-plan-switch" data-plan={plan}>
      <legend className="visually-hidden">योजनाको प्रकार छान्नुहोस्</legend>
      <label
        className={`savings-plan-switch__option${plan === "savings" ? " is-active" : ""}`}
        htmlFor={savingsId}
      >
        <input
          className="visually-hidden"
          checked={plan === "savings"}
          id={savingsId}
          name={`${id}-plan`}
          onChange={() => setPlan("savings")}
          type="radio"
          value="savings"
        />
        <span>बचत</span>
      </label>
      <label
        className={`savings-plan-switch__option${plan === "loans" ? " is-active" : ""}`}
        htmlFor={loansId}
      >
        <input
          className="visually-hidden"
          checked={plan === "loans"}
          id={loansId}
          name={`${id}-plan`}
          onChange={() => setPlan("loans")}
          type="radio"
          value="loans"
        />
        <span>कर्जा</span>
      </label>
    </fieldset>
  );
}
