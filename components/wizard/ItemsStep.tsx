"use client";

import { Field, TextArea, TextInput } from "@/components/ui/Field";
import { ImageUpload } from "@/components/ui/ImageUpload";
import { makeId } from "@/lib/id";
import { useSiteData } from "@/lib/site-context";
import { CustomAttribute, Item, getBusinessTypePreset } from "@/lib/types";

function newItem(presetAttributeLabels: string[]): Item {
  return {
    id: makeId("item"),
    name: "",
    photoDataUrl: undefined,
    price: "",
    description: "",
    category: "",
    inStock: true,
    featured: false,
    customAttributes: presetAttributeLabels.map((key) => ({
      id: makeId("attr"),
      key,
      value: "",
    })),
  };
}

export function ItemsStep() {
  const { data, updateData } = useSiteData();
  const preset = getBusinessTypePreset(data.businessType);

  function updateItem(id: string, patch: Partial<Item>) {
    updateData({
      items: data.items.map((it) => (it.id === id ? { ...it, ...patch } : it)),
    });
  }

  function removeItem(id: string) {
    updateData({ items: data.items.filter((it) => it.id !== id) });
  }

  function addItem() {
    updateData({ items: [...data.items, newItem(preset.attributeLabels)] });
  }

  function updateAttribute(itemId: string, attrId: string, patch: Partial<CustomAttribute>) {
    updateData({
      items: data.items.map((it) =>
        it.id === itemId
          ? {
              ...it,
              customAttributes: it.customAttributes.map((a) =>
                a.id === attrId ? { ...a, ...patch } : a
              ),
            }
          : it
      ),
    });
  }

  function addAttribute(itemId: string) {
    updateData({
      items: data.items.map((it) =>
        it.id === itemId
          ? {
              ...it,
              customAttributes: [
                ...it.customAttributes,
                { id: makeId("attr"), key: "", value: "" },
              ],
            }
          : it
      ),
    });
  }

  function removeAttribute(itemId: string, attrId: string) {
    updateData({
      items: data.items.map((it) =>
        it.id === itemId
          ? {
              ...it,
              customAttributes: it.customAttributes.filter((a) => a.id !== attrId),
            }
          : it
      ),
    });
  }

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-500">
        Add your {preset.itemLabelPlural.toLowerCase()}. Each one supports a
        photo, price, description, category, and any custom details you want
        to show (pre-filled below based on your business type — feel free to
        add or remove).
      </p>

      <div className="space-y-4">
        {data.items.map((item, idx) => (
          <div
            key={item.id}
            className="rounded-lg border border-slate-200 p-4 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700">
                {preset.itemLabel} #{idx + 1}
                {item.name ? `: ${item.name}` : ""}
              </span>
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                className="text-sm text-slate-400 hover:text-red-500"
              >
                Remove
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Field label={`${preset.itemLabel} name`}>
                <TextInput
                  value={item.name}
                  onChange={(e) => updateItem(item.id, { name: e.target.value })}
                />
              </Field>
              <Field label="Price">
                <TextInput
                  value={item.price}
                  onChange={(e) => updateItem(item.id, { price: e.target.value })}
                  placeholder="$24.00"
                />
              </Field>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Category / tag">
                <TextInput
                  value={item.category}
                  onChange={(e) => updateItem(item.id, { category: e.target.value })}
                  placeholder="e.g. Appetizers, Fiction, Signature"
                />
              </Field>
              <Field label="Photo">
                <ImageUpload
                  value={item.photoDataUrl}
                  onChange={(photoDataUrl) => updateItem(item.id, { photoDataUrl })}
                  label="Upload photo"
                />
              </Field>
            </div>

            <Field label="Description">
              <TextArea
                rows={3}
                value={item.description}
                onChange={(e) => updateItem(item.id, { description: e.target.value })}
              />
            </Field>

            <div className="flex gap-6">
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={item.inStock}
                  onChange={(e) => updateItem(item.id, { inStock: e.target.checked })}
                />
                In stock / available
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={item.featured}
                  onChange={(e) => updateItem(item.id, { featured: e.target.checked })}
                />
                Featured on homepage
              </label>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">
                  Custom attributes
                </span>
                <button
                  type="button"
                  onClick={() => addAttribute(item.id)}
                  className="text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  + Add attribute
                </button>
              </div>
              <div className="space-y-2">
                {item.customAttributes.map((attr) => (
                  <div key={attr.id} className="flex items-center gap-2">
                    <TextInput
                      value={attr.key}
                      onChange={(e) =>
                        updateAttribute(item.id, attr.id, { key: e.target.value })
                      }
                      placeholder="Label (e.g. Scent)"
                      className="w-1/3"
                    />
                    <TextInput
                      value={attr.value}
                      onChange={(e) =>
                        updateAttribute(item.id, attr.id, { value: e.target.value })
                      }
                      placeholder="Value (e.g. Vanilla Bourbon)"
                    />
                    <button
                      type="button"
                      onClick={() => removeAttribute(item.id, attr.id)}
                      className="text-slate-400 hover:text-red-500 text-sm shrink-0"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addItem}
        className="rounded-md border border-dashed border-slate-300 w-full py-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
      >
        + Add {preset.itemLabel.toLowerCase()}
      </button>
    </div>
  );
}
