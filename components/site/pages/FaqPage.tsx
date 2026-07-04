import { BusinessData } from "@/lib/types";
import { headingClassFor } from "@/lib/theme";

export function FaqPage({ data }: { data: BusinessData }) {
  return (
    <section className="mx-auto max-w-2xl px-6 py-14">
      <h1 className={`mb-6 text-3xl ${headingClassFor(data.fontStyle)}`}>
        Frequently Asked Questions
      </h1>
      {data.faqs.length === 0 ? (
        <p className="text-slate-400">No FAQs added yet.</p>
      ) : (
        <div className="divide-y divide-slate-200">
          {data.faqs.map((f) => (
            <details key={f.id} className="py-4">
              <summary className="cursor-pointer font-medium text-slate-800">
                {f.question || "Question"}
              </summary>
              <p className="mt-2 text-sm text-slate-600">{f.answer}</p>
            </details>
          ))}
        </div>
      )}
    </section>
  );
}
