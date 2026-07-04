"use client";

import Link from "next/link";
import { useSiteData } from "@/lib/site-context";

export default function Home() {
  const { hasGeneratedSite } = useSiteData();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-50 px-6 text-center">
      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
        SiteBuilder
      </span>
      <h1 className="max-w-xl text-4xl font-bold text-slate-900">
        Turn your business details into a real website in minutes.
      </h1>
      <p className="max-w-lg text-slate-600">
        Fill out one form — your name, logo, products, hours, and story — and
        we&apos;ll generate a multi-page website you can preview instantly and
        edit before it goes live.
      </p>
      <div className="flex gap-3">
        <Link
          href="/create"
          className="rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Start building →
        </Link>
        {hasGeneratedSite && (
          <Link
            href="/preview"
            className="rounded-md border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            View my site
          </Link>
        )}
      </div>
    </main>
  );
}
