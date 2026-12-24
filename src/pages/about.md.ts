import { textFile } from '../lib/text-file';
import { aboutMarkdown } from '../lib/markdown';

export const GET = async () => textFile(await aboutMarkdown(), 'text/markdown');
