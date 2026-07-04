"use client";

import { Field, Select, TextInput } from "@/components/ui/Field";
import { useSiteData } from "@/lib/site-context";
import { makeId } from "@/lib/id";
import { SocialLink, SocialPlatform } from "@/lib/types";

const SOCIAL_PLATFORMS: SocialPlatform[] = [
  "Instagram",
  "Facebook",
  "TikTok",
  "WhatsApp",
  "X",
  "YouTube",
  "Other",
];

export function ContactStep() {
  const { data, updateData } = useSiteData();

  function updateSocial(id: string, patch: Partial<SocialLink>) {
    updateData({
      socials: data.socials.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    });
  }

  function addSocial() {
    updateData({
      socials: [
        ...data.socials,
        { id: makeId("social"), platform: "Instagram", url: "" },
      ],
    });
  }

  function removeSocial(id: string) {
    updateData({ socials: data.socials.filter((s) => s.id !== id) });
  }

  return (
    <div className="space-y-6">
      <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
        <input
          type="checkbox"
          checked={data.isOnlineOnly}
          onChange={(e) => updateData({ isOnlineOnly: e.target.checked })}
        />
        Online only (no physical address)
      </label>

      {!data.isOnlineOnly && (
        <Field label="Address">
          <TextInput
            value={data.address}
            onChange={(e) => updateData({ address: e.target.value })}
            placeholder="123 Main St, Springfield"
          />
        </Field>
      )}

      <div className="grid grid-cols-2 gap-4">
        <Field label="Phone number">
          <TextInput
            value={data.phone}
            onChange={(e) => updateData({ phone: e.target.value })}
            placeholder="(555) 123-4567"
          />
        </Field>
        <Field label="Email">
          <TextInput
            type="email"
            value={data.email}
            onChange={(e) => updateData({ email: e.target.value })}
            placeholder="hello@business.com"
          />
        </Field>
      </div>

      {!data.isOnlineOnly && (
        <Field label="Google Maps embed URL" hint="Optional">
          <TextInput
            value={data.mapEmbedUrl ?? ""}
            onChange={(e) => updateData({ mapEmbedUrl: e.target.value })}
            placeholder="https://www.google.com/maps/embed?..."
          />
        </Field>
      )}

      <div>
        <span className="block text-sm font-medium text-slate-700 mb-2">
          Opening hours
        </span>
        <div className="space-y-2">
          {data.hours.map((h, idx) => (
            <div key={h.day} className="flex items-center gap-3 text-sm">
              <span className="w-24 text-slate-600">{h.day}</span>
              <label className="flex items-center gap-1 text-xs text-slate-500">
                <input
                  type="checkbox"
                  checked={h.closed}
                  onChange={(e) => {
                    const hours = [...data.hours];
                    hours[idx] = { ...h, closed: e.target.checked };
                    updateData({ hours });
                  }}
                />
                Closed
              </label>
              {!h.closed && (
                <>
                  <input
                    type="time"
                    value={h.open}
                    onChange={(e) => {
                      const hours = [...data.hours];
                      hours[idx] = { ...h, open: e.target.value };
                      updateData({ hours });
                    }}
                    className="rounded border border-slate-300 px-2 py-1 text-sm"
                  />
                  <span className="text-slate-400">to</span>
                  <input
                    type="time"
                    value={h.close}
                    onChange={(e) => {
                      const hours = [...data.hours];
                      hours[idx] = { ...h, close: e.target.value };
                      updateData({ hours });
                    }}
                    className="rounded border border-slate-300 px-2 py-1 text-sm"
                  />
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="block text-sm font-medium text-slate-700">
            Social links
          </span>
          <button
            type="button"
            onClick={addSocial}
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            + Add social link
          </button>
        </div>
        <div className="space-y-2">
          {data.socials.map((s) => (
            <div key={s.id} className="flex items-center gap-2">
              <Select
                value={s.platform}
                onChange={(e) =>
                  updateSocial(s.id, { platform: e.target.value as SocialPlatform })
                }
                className="w-36 shrink-0"
              >
                {SOCIAL_PLATFORMS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </Select>
              <TextInput
                value={s.url}
                onChange={(e) => updateSocial(s.id, { url: e.target.value })}
                placeholder="https://instagram.com/yourbusiness"
              />
              <button
                type="button"
                onClick={() => removeSocial(s.id)}
                className="text-slate-400 hover:text-red-500 text-sm shrink-0"
              >
                Remove
              </button>
            </div>
          ))}
          {data.socials.length === 0 && (
            <p className="text-sm text-slate-400">No social links added yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
