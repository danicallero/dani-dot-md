import { textFile } from '../lib/text-file';
import { aboutMarkdown } from '../lib/markdown';

export const GET = () => textFile(aboutMarkdown(), 'text/markdown');
