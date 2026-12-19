import type { Collection } from "@/lib/collections";

// These cover choices are local to Work. Homepage photography and tiles stay independent.
type Cover = { image?: string; preview?: string; line?: string };
export const covers: Record<string, Partial<Record<Collection, Cover>>> = {
  "google-room-98": {
    All: { image: "room98-photo-collaboration-table", preview: "room98-photo-presentation-audience", line: "A screen becomes a doorway into a workshop." },
    Experiential: { line: "The screen opens. The audience walks through." },
    Spatial: { image: "room98-photo-entry-arch", preview: "room98-photo-collaboration-table" },
    Brand: { image: "room98-photo-logo-wall", line: "A name, a mark and a place for a working session." },
  },
  "lsd-running": {
    All: { image: "lsd-product-boulder", preview: "lsd-photo-bench-wide", line: "A running store doubles as a meeting point." },
    Brand: { line: "The stone in the shop becomes a backdrop for the shoes." },
    Spatial: { image: "lsd-photo-bench-wide", preview: "lsd-photo-bench-arc", line: "Concealed storage leaves room for runners to meet." },
  },
  metropolis: { All: { preview: "metropolis-027", line: "A bright commons gives way to a hidden lounge." },
    Spatial: { line: "From a daylit commons to a tucked-away speakeasy." } },
  "place-at-table": {
    All: { image: "place-at-table-07", preview: "place-at-table-06", line: "Dinner starts with a chair." },
    Hospitality: { image: "place-at-table-06", preview: "place-at-table-08", line: "The meal takes shape as guests pass dishes." },
  },
  "club-gemini": {
    All: { image: "club-gemini-02", preview: "club-gemini-03", line: "An evening lounge for conversations in twos and threes." },
    Hospitality: { line: "Velvet and low seating make space for small groups." },
  },
  "april-jean": {
    All: { image: "april-jean-05", preview: "april-jean-06", line: "A small sign marks the bar on the corner." },
    Brand: { image: "april-jean-02", preview: "april-jean-05", line: "From the street sign to the last round." },
  },
  lightspark: {
    All: { image: "lightspark-01", line: "Step away from the shared table into a library alcove." },
    Brand: { line: "A workplace identity takes shape under timber trusses." },
  },
  "kilroy-oyster-point": {
    All: { image: "kilroy-photo-atrium", preview: "kilroy-photo-mezzanine-lounge", line: "The campus walk continues indoors." },
  },
};
