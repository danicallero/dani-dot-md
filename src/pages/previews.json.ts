import type { APIRoute } from 'astro';
import { allPreviews } from '../lib/previews';

export const GET: APIRoute = async () => new Response(JSON.stringify(await allPreviews()), { headers: { 'Content-Type': 'application/json' } });
