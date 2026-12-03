import credits from "../data/venue-credits.json";
import images from "../data/venue-images.json";
// Returns {author, license, url} for the venue photo used by a source, or null.
export function venueCredit(source: string | undefined) {
  const f = (images as Record<string, string>)[source ?? ""];
  const c = f ? (credits as Record<string, any>)[f] : null;
  return c && (c.author || c.license) ? c : null;
}
