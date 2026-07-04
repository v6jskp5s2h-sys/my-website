"use client";

import { useMemo, useState } from "react";
import { BusinessData, getBusinessTypePreset } from "@/lib/types";
import { headingClassFor } from "@/lib/theme";

export function CatalogPage({ data }: { data: BusinessData }) {
  const preset = getBusinessTypePreset(data.businessType);
  const categories = useMemo(
    () =>
      Array.from(
        new Set(data.items.map((i) => i.category).filter(Boolean))
      ),
    [data.items]
  );
  const [filter, setFilter] = useState<string | null>(null);
  const items = filter ? data.items.filter((i) => i.category === filter) : data.items;

  return (
    <section className="px-6 py-14">
      <h1 className={`mb-6 text-3xl ${headingClassFor(data.fontStyle)}`}>
        {preset.itemLabelPlural}
      </h1>

      {categories.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            onClick={() => setFilter(null)}
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              filter === null ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                filter === c ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      {items.length === 0 ? (
        <p className="text-slate-400">
          No {preset.itemLabelPlural.toLowerCase()} added yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {items.map((item) => (
            <div key={item.id} className="overflow-hidden rounded-lg border border-slate-200">
              {item.photoDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.photoDataUrl}
                  alt={item.name}
                  className="h-44 w-full object-cover"
                />
              ) : (
                <div className="h-44 w-full bg-slate-100" />
              )}
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold">{item.name || "Untitled"}</h3>
                  {item.price && (
                    <span className="whitespace-nowrap text-sm font-medium text-slate-600">
                      {item.price}
                    </span>
                  )}
                </div>
                {item.category && (
                  <p className="mt-1 text-xs uppercase tracking-wide text-slate-400">
                    {item.category}
                  </p>
                )}
                {item.description && (
                  <p className="mt-2 text-sm text-slate-600">{item.description}</p>
                )}
                {item.customAttributes.filter((a) => a.key).length > 0 && (
                  <dl className="mt-3 space-y-1 text-xs text-slate-500">
                    {item.customAttributes
                      .filter((a) => a.key)
                      .map((a) => (
                        <div key={a.id} className="flex gap-1">
                          <dt className="font-medium">{a.key}:</dt>
                          <dd>{a.value}</dd>
                        </div>
                      ))}
                  </dl>
                )}
                {!item.inStock && (
                  <p className="mt-2 text-xs font-semibold text-red-500">
                    Currently unavailable
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
