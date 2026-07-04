"use client";

import { useState } from "react";
import { BusinessData, PAGE_TYPE_LABELS, PageType } from "@/lib/types";
import { fontClassFor, headingClassFor } from "@/lib/theme";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { CatalogPage } from "./pages/CatalogPage";
import { GalleryPage } from "./pages/GalleryPage";
import { TestimonialsPage } from "./pages/TestimonialsPage";
import { FaqPage } from "./pages/FaqPage";
import { ContactPage } from "./pages/ContactPage";
import { BlogPage } from "./pages/BlogPage";

const PAGE_ORDER: PageType[] = [
  "home",
  "about",
  "catalog",
  "gallery",
  "testimonials",
  "faq",
  "blog",
  "contact",
];

const PAGE_COMPONENTS: Record<PageType, React.ComponentType<{ data: BusinessData }>> = {
  home: HomePage,
  about: AboutPage,
  catalog: CatalogPage,
  gallery: GalleryPage,
  testimonials: TestimonialsPage,
  faq: FaqPage,
  blog: BlogPage,
  contact: ContactPage,
};

export function GeneratedSite({
  data,
  viewport = "desktop",
}: {
  data: BusinessData;
  viewport?: "desktop" | "mobile";
}) {
  const orderedPages = PAGE_ORDER.filter((p) => data.pageTypes.includes(p));
  const [current, setCurrent] = useState<PageType>(orderedPages[0] ?? "home");
  const activePage = orderedPages.includes(current) ? current : orderedPages[0];
  const CurrentPage = PAGE_COMPONENTS[activePage ?? "home"];

  return (
    <div
      className={`min-h-full bg-white ${fontClassFor(data.fontStyle)}`}
      style={
        {
          "--brand-primary": data.primaryColor,
          "--brand-secondary": data.secondaryColor,
        } as React.CSSProperties
      }
    >
      <header
        className="flex items-center justify-between gap-4 border-b px-6 py-4"
        style={{ borderColor: data.secondaryColor + "22" }}
      >
        <div className="flex items-center gap-3">
          {data.logoDataUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={data.logoDataUrl}
              alt={`${data.businessName} logo`}
              className="h-9 w-9 rounded-md object-cover"
            />
          ) : (
            <div
              className="h-9 w-9 rounded-md"
              style={{ backgroundColor: data.primaryColor }}
            />
          )}
          <span className={`text-lg ${headingClassFor(data.fontStyle)}`}>
            {data.businessName || "Your Business"}
          </span>
        </div>
        <nav className={`flex flex-wrap gap-1 ${viewport === "mobile" ? "hidden" : ""}`}>
          {orderedPages.map((p) => (
            <button
              key={p}
              onClick={() => setCurrent(p)}
              className="rounded-md px-3 py-1.5 text-sm font-medium transition-colors"
              style={
                activePage === p
                  ? { backgroundColor: data.primaryColor, color: "#fff" }
                  : { color: data.secondaryColor }
              }
            >
              {PAGE_TYPE_LABELS[p]}
            </button>
          ))}
        </nav>
        {viewport === "mobile" && (
          <select
            value={activePage}
            onChange={(e) => setCurrent(e.target.value as PageType)}
            className="rounded-md border border-slate-300 px-2 py-1 text-sm"
          >
            {orderedPages.map((p) => (
              <option key={p} value={p}>
                {PAGE_TYPE_LABELS[p]}
              </option>
            ))}
          </select>
        )}
      </header>

      <main>{CurrentPage && <CurrentPage data={data} />}</main>

      <footer
        className="mt-16 border-t px-6 py-8 text-sm text-slate-500"
        style={{ borderColor: data.secondaryColor + "22" }}
      >
        <p>
          © {new Date().getFullYear()} {data.businessName || "Your Business"}.
          All rights reserved.
        </p>
      </footer>
    </div>
  );
}
