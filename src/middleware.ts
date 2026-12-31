import { defineMiddleware } from "astro:middleware";
import { FINE_NBSP } from "./utils/frenchTypography.js";

/** Contenu laissé tel quel : code, champs, et îlots React (l'hydratation compare le texte au rendu serveur). */
const SKIPPED = /^(script|style|pre|code|textarea|astro-island)$/;

/**
 * Espaces insécables devant « : ; ? ! » et à l'intérieur des guillemets, dans le texte affiché.
 * Ne remplace que des espaces déjà présentes ; attributs, JSON-LD et <head> ne sont pas touchés.
 */
export function protectFrenchSpaces(html: string): string {
  const start = html.indexOf("<body");
  if (start < 0) return html;
  let skipped = "";
  const body = html.slice(start).replace(/<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)(?:"[^"]*"|'[^']*'|[^>"'])*>|[^<]+/g, (part, close, tag) => {
    if (tag) {
      const name = tag.toLowerCase();
      if (skipped) {
        if (close && name === skipped) skipped = "";
      } else if (!close && SKIPPED.test(name)) skipped = name;
      return part;
    }
    if (skipped || part.startsWith("<!--")) return part;
    return part.replace(/\s+(?=[:;?!»])/g, FINE_NBSP).replace(/«\s+(?=\S)/g, `«${FINE_NBSP}`);
  });
  return html.slice(0, start) + body;
}

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!response.headers.get("content-type")?.includes("text/html")) return response;
  return new Response(protectFrenchSpaces(await response.text()), response);
});
