import { BusinessData } from "@/lib/types";
import { headingClassFor } from "@/lib/theme";

export function AboutPage({ data }: { data: BusinessData }) {
  return (
    <section className="mx-auto max-w-2xl px-6 py-16">
      <h1 className={`mb-6 text-3xl ${headingClassFor(data.fontStyle)}`}>
        About {data.businessName || "Us"}
      </h1>
      <p className="whitespace-pre-line leading-relaxed text-slate-700">
        {data.aboutText || "Tell your story here."}
      </p>
    </section>
  );
}
