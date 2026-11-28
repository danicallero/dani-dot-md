import { aboutMarkdown } from '../lib/markdown';

export const GET = () => new Response(aboutMarkdown(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
