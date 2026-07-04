import { FontStyle } from "./types";

export function fontClassFor(style: FontStyle): string {
  switch (style) {
    case "classic":
      return "font-serif";
    case "editorial":
      return "font-serif tracking-tight";
    case "playful":
      return "font-sans";
    case "modern":
    default:
      return "font-sans";
  }
}

export function headingClassFor(style: FontStyle): string {
  switch (style) {
    case "classic":
      return "font-serif";
    case "editorial":
      return "font-serif uppercase tracking-wide";
    case "playful":
      return "font-sans font-extrabold";
    case "modern":
    default:
      return "font-sans font-bold";
  }
}
