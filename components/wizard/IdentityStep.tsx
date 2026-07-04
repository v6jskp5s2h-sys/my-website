"use client";

import { Field, TextArea, TextInput, Select } from "@/components/ui/Field";
import { ImageUpload } from "@/components/ui/ImageUpload";
import { useSiteData } from "@/lib/site-context";
import { FONT_STYLE_LABELS, FontStyle } from "@/lib/types";

export function IdentityStep() {
  const { data, updateData } = useSiteData();

  return (
    <div className="space-y-6">
      <Field label="Business name">
        <TextInput
          value={data.businessName}
          onChange={(e) => updateData({ businessName: e.target.value })}
          placeholder="Luma Candle Co."
        />
      </Field>

      <Field label="Tagline / slogan" hint="Short, optional">
        <TextInput
          value={data.tagline}
          onChange={(e) => updateData({ tagline: e.target.value })}
          placeholder="Hand-poured, small batch, big glow"
        />
      </Field>

      <Field label="Logo">
        <ImageUpload
          value={data.logoDataUrl}
          onChange={(logoDataUrl) => updateData({ logoDataUrl })}
          label="Upload logo"
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Primary color">
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={data.primaryColor}
              onChange={(e) => updateData({ primaryColor: e.target.value })}
              className="h-9 w-12 rounded border border-slate-300"
            />
            <TextInput
              value={data.primaryColor}
              onChange={(e) => updateData({ primaryColor: e.target.value })}
            />
          </div>
        </Field>
        <Field label="Secondary color">
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={data.secondaryColor}
              onChange={(e) => updateData({ secondaryColor: e.target.value })}
              className="h-9 w-12 rounded border border-slate-300"
            />
            <TextInput
              value={data.secondaryColor}
              onChange={(e) => updateData({ secondaryColor: e.target.value })}
            />
          </div>
        </Field>
      </div>

      <Field label="Font style">
        <Select
          value={data.fontStyle}
          onChange={(e) => updateData({ fontStyle: e.target.value as FontStyle })}
        >
          {Object.entries(FONT_STYLE_LABELS).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </Select>
      </Field>

      <Field label="About text" hint="Your story, mission, what makes you different">
        <TextArea
          rows={5}
          value={data.aboutText}
          onChange={(e) => updateData({ aboutText: e.target.value })}
          placeholder="Tell visitors who you are and why you do this..."
        />
      </Field>
    </div>
  );
}
