"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSiteData } from "@/lib/site-context";
import { GeneratedSite } from "@/components/site/GeneratedSite";

export default function PreviewPage() {
  const { data, hasGeneratedSite } = useSiteData();
  const router = useRouter();
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (!hasGeneratedSite) {
      router.replace("/create");
    } else {
      setChecked(true);
    }
  }, [hasGeneratedSite, router]);

  if (!checked) return null;

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3">
        <Link href="/create" className="text-sm font-medium text-blue-600 hover:text-blue-700">
          ← Back to editor
        </Link>
        <div className="flex items-center gap-1 rounded-md bg-slate-100 p-1">
          <button
            onClick={() => setViewport("desktop")}
            className={`rounded px-3 py-1 text-xs font-medium ${
              viewport === "desktop" ? "bg-white shadow-sm" : "text-slate-500"
            }`}
          >
            Desktop
          </button>
          <button
            onClick={() => setViewport("mobile")}
            className={`rounded px-3 py-1 text-xs font-medium ${
              viewport === "mobile" ? "bg-white shadow-sm" : "text-slate-500"
            }`}
          >
            Mobile
          </button>
        </div>
        <span className="text-xs text-slate-400">Draft preview — not published</span>
      </div>

      <div className="flex justify-center py-8">
        <div
          className={`overflow-hidden rounded-xl border border-slate-300 bg-white shadow-md transition-all ${
            viewport === "mobile" ? "w-[390px]" : "w-full max-w-6xl"
          }`}
        >
          <GeneratedSite data={data} viewport={viewport} />
        </div>
      </div>
    </div>
  );
}
