import { BusinessData } from "@/lib/types";
import { headingClassFor } from "@/lib/theme";

export function ContactPage({ data }: { data: BusinessData }) {
  return (
    <section className="mx-auto max-w-2xl px-6 py-14">
      <h1 className={`mb-6 text-3xl ${headingClassFor(data.fontStyle)}`}>Contact</h1>

      <dl className="space-y-3 text-sm text-slate-700">
        {!data.isOnlineOnly && data.address && (
          <div>
            <dt className="font-medium text-slate-500">Address</dt>
            <dd>{data.address}</dd>
          </div>
        )}
        {data.phone && (
          <div>
            <dt className="font-medium text-slate-500">Phone</dt>
            <dd>{data.phone}</dd>
          </div>
        )}
        {data.email && (
          <div>
            <dt className="font-medium text-slate-500">Email</dt>
            <dd>{data.email}</dd>
          </div>
        )}
      </dl>

      {data.hours.length > 0 && (
        <div className="mt-6">
          <h2 className="mb-2 font-medium text-slate-500">Hours</h2>
          <table className="text-sm text-slate-700">
            <tbody>
              {data.hours.map((h) => (
                <tr key={h.day}>
                  <td className="pr-4 py-0.5 text-slate-500">{h.day}</td>
                  <td className="py-0.5">
                    {h.closed ? "Closed" : `${h.open} – ${h.close}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {data.socials.length > 0 && (
        <div className="mt-6">
          <h2 className="mb-2 font-medium text-slate-500">Follow us</h2>
          <div className="flex flex-wrap gap-3">
            {data.socials
              .filter((s) => s.url)
              .map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-slate-300 px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
                >
                  {s.platform}
                </a>
              ))}
          </div>
        </div>
      )}

      {!data.isOnlineOnly && data.mapEmbedUrl && (
        <div className="mt-6 overflow-hidden rounded-lg border border-slate-200">
          <iframe
            src={data.mapEmbedUrl}
            className="h-64 w-full"
            loading="lazy"
            title="Location map"
          />
        </div>
      )}
    </section>
  );
}
