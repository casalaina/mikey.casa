import { redirect } from "@sveltejs/kit";
// Prerendered; SvelteKit turns this into a 302 route on Vercel
export function load() {
  throw redirect(302, "/laina");
}
