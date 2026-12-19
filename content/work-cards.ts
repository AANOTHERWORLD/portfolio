import type { Collection } from "@/lib/collections";

// These cover choices are local to Work. Homepage photography and tiles stay independent.
type Cover = { image?: string; preview?: string; line?: string };
export const covers: Record<string, Partial<Record<Collection, Cover>>> = {
  "tell-me-more": {
    All: { image: "tell-me-more-04", preview: "tell-me-more-03", line: "One guest writes the next guest’s prompt." },
    Experiential: { image: "tell-me-more-01", preview: "tell-me-more-04" },
    Spatial: { image: "tell-me-more-05", preview: "tell-me-more-02", line: "Handwritten questions fill a railway vault in Milan." },
  },
  "google-marketing-live-2023": {
    All: { image: "google-marketing-live-2023-01", preview: "google-marketing-live-2023-05", line: "One circle, three ways to gather." },
    Brand: { image: "google-marketing-live-2023-04", preview: "google-marketing-live-2023-01", line: "A circle moves from event graphics into the Demo Hub." },
    Spatial: { image: "google-marketing-live-2023-05", preview: "google-marketing-live-2023-01", line: "From a curved counter to a ring of stage lights." },
  },
  "google-ai-talent-experience": {
    All: { image: "google-ai-talent-experience-04", preview: "google-ai-talent-experience-01", line: "Follow the green dinosaur to your cohort." },
    Spatial: { image: "google-ai-talent-experience-05", preview: "google-ai-talent-experience-04", line: "Fabric canopies mark out rooms for small groups." },
  },
  "spruce-goose-leadership-pop-up": {
    All: { image: "spruce-goose-leadership-pop-up-02", preview: "spruce-goose-leadership-pop-up-01", line: "What if we took guests backstage?" },
    Spatial: { preview: "spruce-goose-leadership-pop-up-03", line: "On one side, a blue stage. On the other, the lighting rig." },
    Hospitality: { image: "spruce-goose-leadership-pop-up-01", preview: "spruce-goose-leadership-pop-up-05", line: "A lounge furnished from Google’s prop collection." },
  },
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
