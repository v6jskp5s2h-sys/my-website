import { BusinessData } from "@/lib/types";
import { headingClassFor } from "@/lib/theme";

export function GalleryPage({ data }: { data: BusinessData }) {
  return (
    <section className="px-6 py-14">
      <h1 className={`mb-6 text-3xl ${headingClassFor(data.fontStyle)}`}>Gallery</h1>
      {data.galleryPhotos.length === 0 ? (
        <p className="text-slate-400">No photos added yet.</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {data.galleryPhotos.map((photo, idx) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={idx}
              src={photo}
              alt={`Gallery photo ${idx + 1}`}
              className="aspect-square w-full rounded-lg object-cover"
            />
          ))}
        </div>
      )}
    </section>
  );
}
