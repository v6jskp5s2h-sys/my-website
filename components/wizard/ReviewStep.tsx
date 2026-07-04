"use client";

import { useSiteData } from "@/lib/site-context";
import { PAGE_TYPE_LABELS, getBusinessTypePreset } from "@/lib/types";
import { useRouter } from "next/navigation";

export function ReviewStep() {
  const { data, markGenerated } = useSiteData();
  const preset = getBusinessTypePreset(data.businessType);
  const router = useRouter();

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-500">
        Here&apos;s a summary of what will be generated. You can go back to any
        step to make changes, or generate your site now and edit further from
        the live preview.
      </p>

      <dl className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <dt className="text-slate-400">Business name</dt>
          <dd className="font-medium text-slate-800">
            {data.businessName || "(not set)"}
          </dd>
        </div>
        <div>
          <dt className="text-slate-400">Business type</dt>
          <dd className="font-medium text-slate-800">{preset.label}</dd>
        </div>
        <div>
          <dt className="text-slate-400">Pages</dt>
          <dd className="font-medium text-slate-800">
            {data.pageTypes.map((p) => PAGE_TYPE_LABELS[p]).join(", ")}
          </dd>
        </div>
        <div>
          <dt className="text-slate-400">
            {preset.itemLabelPlural}
          </dt>
          <dd className="font-medium text-slate-800">{data.items.length} added</dd>
        </div>
      </dl>

      <button
        type="button"
        onClick={() => {
          markGenerated();
          router.push("/preview");
        }}
        className="w-full rounded-md bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
      >
        Generate site & preview →
      </button>
    </div>
  );
}
