"use client";

import { Field, Select } from "@/components/ui/Field";
import { useSiteData } from "@/lib/site-context";
import {
  BUSINESS_TYPE_PRESETS,
  BusinessTypeKey,
  PAGE_TYPE_DESCRIPTIONS,
  PAGE_TYPE_LABELS,
  PageType,
} from "@/lib/types";

const ALL_PAGE_TYPES = Object.keys(PAGE_TYPE_LABELS) as PageType[];

const PAGE_COUNT_PRESETS: { count: number; label: string; pages: PageType[] }[] = [
  { count: 3, label: "3 pages — the essentials", pages: ["home", "catalog", "contact"] },
  {
    count: 4,
    label: "4 pages — add About",
    pages: ["home", "about", "catalog", "contact"],
  },
  {
    count: 6,
    label: "6 pages — full breakdown",
    pages: ["home", "about", "catalog", "gallery", "testimonials", "contact"],
  },
  {
    count: 8,
    label: "8 pages — everything",
    pages: ALL_PAGE_TYPES,
  },
];

export function StructureStep() {
  const { data, updateData } = useSiteData();

  function togglePageType(pt: PageType) {
    const has = data.pageTypes.includes(pt);
    if (has && pt === "home") return; // Home is always included
    updateData({
      pageTypes: has
        ? data.pageTypes.filter((p) => p !== pt)
        : [...data.pageTypes, pt],
    });
  }

  return (
    <div className="space-y-6">
      <Field label="Business type" hint="Auto-fills suggested item fields — you can still customize them later">
        <Select
          value={data.businessType}
          onChange={(e) =>
            updateData({ businessType: e.target.value as BusinessTypeKey })
          }
        >
          {BUSINESS_TYPE_PRESETS.map((p) => (
            <option key={p.key} value={p.key}>
              {p.label}
            </option>
          ))}
        </Select>
      </Field>

      <div>
        <span className="block text-sm font-medium text-slate-700 mb-2">
          Quick page-count presets
        </span>
        <div className="grid grid-cols-2 gap-2">
          {PAGE_COUNT_PRESETS.map((preset) => (
            <button
              key={preset.count}
              type="button"
              onClick={() => updateData({ pageTypes: preset.pages })}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm text-left hover:bg-slate-50"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className="block text-sm font-medium text-slate-700 mb-2">
          Pages to include
        </span>
        <div className="space-y-2">
          {ALL_PAGE_TYPES.map((pt) => (
            <label
              key={pt}
              className="flex items-start gap-3 rounded-md border border-slate-200 px-3 py-2 hover:bg-slate-50"
            >
              <input
                type="checkbox"
                checked={data.pageTypes.includes(pt)}
                disabled={pt === "home"}
                onChange={() => togglePageType(pt)}
                className="mt-1"
              />
              <span>
                <span className="block text-sm font-medium text-slate-800">
                  {PAGE_TYPE_LABELS[pt]}
                  {pt === "home" && (
                    <span className="ml-2 text-xs text-slate-400">(always included)</span>
                  )}
                </span>
                <span className="block text-xs text-slate-500">
                  {PAGE_TYPE_DESCRIPTIONS[pt]}
                </span>
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
