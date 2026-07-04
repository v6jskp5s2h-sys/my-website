import { BusinessData } from "@/lib/types";
import { headingClassFor } from "@/lib/theme";

export function HomePage({ data }: { data: BusinessData }) {
  const featured = data.items.filter((i) => i.featured);
  const preview = featured.length > 0 ? featured : data.items.slice(0, 3);

  return (
    <div>
      <section
        className="px-6 py-20 text-center"
        style={{ backgroundColor: data.primaryColor + "0d" }}
      >
        {data.logoDataUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={data.logoDataUrl}
            alt={`${data.businessName} logo`}
            className="mx-auto mb-6 h-20 w-20 rounded-full object-cover"
          />
        )}
        <h1 className={`text-4xl md:text-5xl ${headingClassFor(data.fontStyle)}`}>
          {data.businessName || "Your Business Name"}
        </h1>
        {data.tagline && (
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">
            {data.tagline}
          </p>
        )}
        <button
          className="mt-8 rounded-md px-6 py-3 text-sm font-semibold text-white"
          style={{ backgroundColor: data.primaryColor }}
        >
          Explore
        </button>
      </section>

      {preview.length > 0 && (
        <section className="px-6 py-14">
          <h2 className={`mb-6 text-2xl ${headingClassFor(data.fontStyle)}`}>
            {featured.length > 0 ? "Featured" : "Highlights"}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
            {preview.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-lg border border-slate-200"
              >
                {item.photoDataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.photoDataUrl}
                    alt={item.name}
                    className="h-40 w-full object-cover"
                  />
                ) : (
                  <div className="h-40 w-full bg-slate-100" />
                )}
                <div className="p-4">
                  <h3 className="font-semibold">{item.name || "Untitled"}</h3>
                  {item.price && (
                    <p className="text-sm text-slate-500">{item.price}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
