"use client";

import { Field, TextArea, TextInput } from "@/components/ui/Field";
import { ImageUpload } from "@/components/ui/ImageUpload";
import { makeId } from "@/lib/id";
import { useSiteData } from "@/lib/site-context";

export function ExtrasStep() {
  const { data, updateData } = useSiteData();
  const showGallery = data.pageTypes.includes("gallery");
  const showTestimonials = data.pageTypes.includes("testimonials");
  const showFaq = data.pageTypes.includes("faq");
  const showBlog = data.pageTypes.includes("blog");

  if (!showGallery && !showTestimonials && !showFaq && !showBlog) {
    return (
      <p className="text-sm text-slate-500">
        No extra content needed — you didn&apos;t select Gallery, Testimonials,
        FAQ, or Blog pages in the Structure step. Go back if you&apos;d like to
        add one of those.
      </p>
    );
  }

  return (
    <div className="space-y-10">
      {showGallery && (
        <section>
          <h3 className="text-sm font-semibold text-slate-800 mb-2">Gallery photos</h3>
          <div className="flex flex-wrap gap-3">
            {data.galleryPhotos.map((photo, idx) => (
              <div key={idx} className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo}
                  alt={`Gallery photo ${idx + 1}`}
                  className="h-20 w-20 rounded-md object-cover border border-slate-200"
                />
                <button
                  type="button"
                  onClick={() =>
                    updateData({
                      galleryPhotos: data.galleryPhotos.filter((_, i) => i !== idx),
                    })
                  }
                  className="absolute -top-2 -right-2 bg-white border border-slate-300 rounded-full h-5 w-5 text-xs leading-none text-slate-500 hover:text-red-500"
                >
                  ×
                </button>
              </div>
            ))}
            <ImageUpload
              value={undefined}
              onChange={(dataUrl) => {
                if (dataUrl) {
                  updateData({ galleryPhotos: [...data.galleryPhotos, dataUrl] });
                }
              }}
              label="Add photo"
            />
          </div>
        </section>
      )}

      {showTestimonials && (
        <section>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-slate-800">Testimonials</h3>
            <button
              type="button"
              onClick={() =>
                updateData({
                  testimonials: [
                    ...data.testimonials,
                    { id: makeId("testimonial"), name: "", quote: "", rating: 5 },
                  ],
                })
              }
              className="text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              + Add testimonial
            </button>
          </div>
          <div className="space-y-4">
            {data.testimonials.map((t) => (
              <div key={t.id} className="rounded-md border border-slate-200 p-3 space-y-2">
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Name">
                    <TextInput
                      value={t.name}
                      onChange={(e) =>
                        updateData({
                          testimonials: data.testimonials.map((x) =>
                            x.id === t.id ? { ...x, name: e.target.value } : x
                          ),
                        })
                      }
                    />
                  </Field>
                  <Field label="Rating (1-5)">
                    <TextInput
                      type="number"
                      min={1}
                      max={5}
                      value={t.rating}
                      onChange={(e) =>
                        updateData({
                          testimonials: data.testimonials.map((x) =>
                            x.id === t.id
                              ? { ...x, rating: Number(e.target.value) }
                              : x
                          ),
                        })
                      }
                    />
                  </Field>
                </div>
                <Field label="Quote">
                  <TextArea
                    rows={2}
                    value={t.quote}
                    onChange={(e) =>
                      updateData({
                        testimonials: data.testimonials.map((x) =>
                          x.id === t.id ? { ...x, quote: e.target.value } : x
                        ),
                      })
                    }
                  />
                </Field>
                <button
                  type="button"
                  onClick={() =>
                    updateData({
                      testimonials: data.testimonials.filter((x) => x.id !== t.id),
                    })
                  }
                  className="text-xs text-slate-400 hover:text-red-500"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {showFaq && (
        <section>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-slate-800">FAQ</h3>
            <button
              type="button"
              onClick={() =>
                updateData({
                  faqs: [...data.faqs, { id: makeId("faq"), question: "", answer: "" }],
                })
              }
              className="text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              + Add FAQ
            </button>
          </div>
          <div className="space-y-4">
            {data.faqs.map((f) => (
              <div key={f.id} className="rounded-md border border-slate-200 p-3 space-y-2">
                <Field label="Question">
                  <TextInput
                    value={f.question}
                    onChange={(e) =>
                      updateData({
                        faqs: data.faqs.map((x) =>
                          x.id === f.id ? { ...x, question: e.target.value } : x
                        ),
                      })
                    }
                  />
                </Field>
                <Field label="Answer">
                  <TextArea
                    rows={2}
                    value={f.answer}
                    onChange={(e) =>
                      updateData({
                        faqs: data.faqs.map((x) =>
                          x.id === f.id ? { ...x, answer: e.target.value } : x
                        ),
                      })
                    }
                  />
                </Field>
                <button
                  type="button"
                  onClick={() => updateData({ faqs: data.faqs.filter((x) => x.id !== f.id) })}
                  className="text-xs text-slate-400 hover:text-red-500"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {showBlog && (
        <section>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-slate-800">Blog / News posts</h3>
            <button
              type="button"
              onClick={() =>
                updateData({
                  blogPosts: [
                    ...data.blogPosts,
                    {
                      id: makeId("post"),
                      title: "",
                      date: new Date().toISOString().slice(0, 10),
                      body: "",
                    },
                  ],
                })
              }
              className="text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              + Add post
            </button>
          </div>
          <div className="space-y-4">
            {data.blogPosts.map((p) => (
              <div key={p.id} className="rounded-md border border-slate-200 p-3 space-y-2">
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Title">
                    <TextInput
                      value={p.title}
                      onChange={(e) =>
                        updateData({
                          blogPosts: data.blogPosts.map((x) =>
                            x.id === p.id ? { ...x, title: e.target.value } : x
                          ),
                        })
                      }
                    />
                  </Field>
                  <Field label="Date">
                    <TextInput
                      type="date"
                      value={p.date}
                      onChange={(e) =>
                        updateData({
                          blogPosts: data.blogPosts.map((x) =>
                            x.id === p.id ? { ...x, date: e.target.value } : x
                          ),
                        })
                      }
                    />
                  </Field>
                </div>
                <Field label="Body">
                  <TextArea
                    rows={3}
                    value={p.body}
                    onChange={(e) =>
                      updateData({
                        blogPosts: data.blogPosts.map((x) =>
                          x.id === p.id ? { ...x, body: e.target.value } : x
                        ),
                      })
                    }
                  />
                </Field>
                <button
                  type="button"
                  onClick={() =>
                    updateData({ blogPosts: data.blogPosts.filter((x) => x.id !== p.id) })
                  }
                  className="text-xs text-slate-400 hover:text-red-500"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
