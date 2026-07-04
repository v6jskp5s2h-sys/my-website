import { BusinessData } from "@/lib/types";
import { headingClassFor } from "@/lib/theme";

export function TestimonialsPage({ data }: { data: BusinessData }) {
  return (
    <section className="px-6 py-14">
      <h1 className={`mb-6 text-3xl ${headingClassFor(data.fontStyle)}`}>
        What people are saying
      </h1>
      {data.testimonials.length === 0 ? (
        <p className="text-slate-400">No testimonials added yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {data.testimonials.map((t) => (
            <div key={t.id} className="rounded-lg border border-slate-200 p-5">
              <div className="mb-2 text-amber-500" aria-hidden>
                {"★".repeat(Math.max(0, Math.min(5, t.rating)))}
                {"☆".repeat(5 - Math.max(0, Math.min(5, t.rating)))}
              </div>
              <p className="italic text-slate-700">&ldquo;{t.quote}&rdquo;</p>
              <p className="mt-3 text-sm font-semibold text-slate-500">
                — {t.name || "Anonymous"}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
