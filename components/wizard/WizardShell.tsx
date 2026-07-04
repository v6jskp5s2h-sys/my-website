"use client";

import { useState } from "react";
import { WIZARD_STEPS } from "./steps";
import { IdentityStep } from "./IdentityStep";
import { ContactStep } from "./ContactStep";
import { StructureStep } from "./StructureStep";
import { ItemsStep } from "./ItemsStep";
import { ExtrasStep } from "./ExtrasStep";
import { ReviewStep } from "./ReviewStep";

const STEP_COMPONENTS = {
  identity: IdentityStep,
  contact: ContactStep,
  structure: StructureStep,
  items: ItemsStep,
  extras: ExtrasStep,
  review: ReviewStep,
};

export function WizardShell() {
  const [stepIndex, setStepIndex] = useState(0);
  const step = WIZARD_STEPS[stepIndex];
  const StepComponent = STEP_COMPONENTS[step.id];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === WIZARD_STEPS.length - 1;

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <ol className="mb-8 flex flex-wrap gap-2">
        {WIZARD_STEPS.map((s, idx) => (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => setStepIndex(idx)}
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                idx === stepIndex
                  ? "bg-blue-600 text-white"
                  : idx < stepIndex
                  ? "bg-blue-100 text-blue-700"
                  : "bg-slate-100 text-slate-400"
              }`}
            >
              {idx + 1}. {s.label}
            </button>
          </li>
        ))}
      </ol>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-lg font-semibold text-slate-900">
          {step.label}
        </h2>
        <StepComponent />
      </div>

      <div className="mt-6 flex justify-between">
        <button
          type="button"
          disabled={isFirst}
          onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
          className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 disabled:opacity-40"
        >
          ← Back
        </button>
        {!isLast && (
          <button
            type="button"
            onClick={() =>
              setStepIndex((i) => Math.min(WIZARD_STEPS.length - 1, i + 1))
            }
            className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Next →
          </button>
        )}
      </div>
    </div>
  );
}
