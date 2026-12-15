import "server-only";
import { getEnv } from "./env";
import { PAGE_SIZE } from "./content";

export type Slide = { id: number; image: string; alt: string };
export type SlidePage = { items: Slide[]; next: number | null };

export async function getSlides(offset: number): Promise<SlidePage | null> {
  const { DB } = await getEnv();
  try {
    const { results } = await DB.prepare(
      "SELECT id, image, alt FROM hero_slides ORDER BY position, id LIMIT ? OFFSET ?",
    ).bind(PAGE_SIZE + 1, offset).all<Slide>();
    return {
      items: results.slice(0, PAGE_SIZE),
      next: results.length > PAGE_SIZE ? offset + PAGE_SIZE : null,
    };
  } catch (error) {
    // Keep the rest of the homepage available during a code-first rollout.
    if (error instanceof Error && error.message.includes("no such table: hero_slides")) return null;
    throw error;
  }
}
