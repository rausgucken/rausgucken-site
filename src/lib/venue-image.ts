import map from "../data/venue-images.json";
// Shared text-free venue photo per source; falls back to the city hub image.
export function venueImage(source: string | undefined, city: string): string {
  const f = (map as Record<string, string>)[source ?? ""];
  return f ? `/og/venue-share/${f}` : `/og/${city}/default.jpg`;
}
