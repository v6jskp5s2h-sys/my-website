"use client";

import { useRef } from "react";
import { fileToDataUrl } from "@/lib/file-to-data-url";

export function ImageUpload({
  value,
  onChange,
  label = "Upload image",
  className = "",
}: {
  value?: string;
  onChange: (dataUrl: string | undefined) => void;
  label?: string;
  className?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {value ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={value}
          alt="Uploaded preview"
          className="h-16 w-16 rounded-md object-cover border border-slate-200"
        />
      ) : (
        <div className="h-16 w-16 rounded-md border border-dashed border-slate-300 flex items-center justify-center text-slate-300 text-xs">
          No image
        </div>
      )}
      <div className="flex flex-col gap-1">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          {label}
        </button>
        {value && (
          <button
            type="button"
            onClick={() => onChange(undefined)}
            className="text-xs text-slate-400 hover:text-red-500 text-left"
          >
            Remove
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (file) {
            onChange(await fileToDataUrl(file));
          }
          e.target.value = "";
        }}
      />
    </div>
  );
}
