import type { Field } from "@/content/editorial";

export const fields: Field[] = ["Experiential", "Brand", "Spatial", "Hospitality"];
export type Collection = "All" | Field;
export type Orders = Record<Collection, string[]>;

export function readField(value?: string | null): Collection {
  return fields.find((f) => f.toLowerCase() === value?.toLowerCase()) ?? "All";
}

export function workPath(field: Collection, slug = "") {
  return "/work/" + (slug ? slug + "/" : "") + (field === "All" ? "" : "?field=" + field.toLowerCase());
}

// Rank only eligible, published projects. New work follows the hand-picked sequence.
const sequences: Orders = {
  All: ["google-room-98", "lsd-running", "metropolis", "tell-me-more", "place-at-table", "google-gso-home-of-the-internet", "google-marketing-live-2023", "kilroy-oyster-point", "april-jean", "tinder-hq", "google-ai-talent-experience", "intuit-turbotax-retail", "openai", "club-gemini", "napa-retreat", "spruce-goose-leadership-pop-up", "google-tokyo-partner-plex", "lightspark", "watt-plaza", "mama-rouge", "the-mark", "google-wsp"],
  Experiential: ["tell-me-more", "google-room-98", "google-marketing-live-2023", "google-ai-talent-experience", "place-at-table", "club-gemini", "google-gso-home-of-the-internet", "spruce-goose-leadership-pop-up", "intuit-turbotax-retail", "google-tokyo-partner-plex", "napa-retreat"],
  Brand: ["lsd-running", "april-jean", "lightspark", "google-marketing-live-2023", "google-gso-home-of-the-internet", "tinder-hq", "google-room-98", "intuit-turbotax-retail"],
  Spatial: ["metropolis", "kilroy-oyster-point", "lightspark", "tinder-hq", "google-room-98", "google-marketing-live-2023", "lsd-running", "google-gso-home-of-the-internet", "tell-me-more", "intuit-turbotax-retail", "openai", "google-tokyo-partner-plex", "watt-plaza", "google-ai-talent-experience", "mama-rouge", "spruce-goose-leadership-pop-up", "the-mark", "google-wsp"],
  Hospitality: ["club-gemini", "april-jean", "place-at-table", "napa-retreat", "spruce-goose-leadership-pop-up", "kilroy-oyster-point", "metropolis", "openai", "google-tokyo-partner-plex", "mama-rouge"],
};

export function makeOrders(entries: { slug: string; fields: Field[] }[]): Orders {
  function order(field: Collection) {
    const ranks = new Map(sequences[field].map((slug, i) => [slug, i]));
    return entries.filter((entry) => field === "All" || entry.fields.includes(field))
      .map((entry) => entry.slug)
      .sort((a, b) => (ranks.get(a) ?? Infinity) - (ranks.get(b) ?? Infinity));
  }
  return { All: order("All"), Experiential: order("Experiential"), Brand: order("Brand"), Spatial: order("Spatial"), Hospitality: order("Hospitality") };
}
