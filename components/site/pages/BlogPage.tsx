import { BusinessData } from "@/lib/types";
import { headingClassFor } from "@/lib/theme";

export function BlogPage({ data }: { data: BusinessData }) {
  return (
    <section className="mx-auto max-w-2xl px-6 py-14">
      <h1 className={`mb-6 text-3xl ${headingClassFor(data.fontStyle)}`}>Blog / News</h1>
      {data.blogPosts.length === 0 ? (
        <p className="text-slate-400">No posts yet.</p>
      ) : (
        <div className="space-y-8">
          {data.blogPosts.map((p) => (
            <article key={p.id}>
              {p.photoDataUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.photoDataUrl}
                  alt={p.title}
                  className="mb-3 h-48 w-full rounded-lg object-cover"
                />
              )}
              <h2 className="text-xl font-semibold">{p.title || "Untitled post"}</h2>
              <p className="mb-2 text-xs text-slate-400">{p.date}</p>
              <p className="whitespace-pre-line text-slate-700">{p.body}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
