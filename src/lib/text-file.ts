/** The mark at the start says it's UTF-8, for servers that send these files without a charset. */
export const textFile = (body: string, type: 'text/markdown' | 'text/plain') =>
  new Response(`\uFEFF${body}`, { headers: { 'Content-Type': `${type}; charset=utf-8` } });
