import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-article.ts';
import '@/ai/flows/assess-article-reliability.ts';
import '@/ai/flows/fetch-user-news-feed.ts';
