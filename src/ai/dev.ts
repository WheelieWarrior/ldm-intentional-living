import { config } from 'dotenv';
config();

import '@/ai/flows/generate-personalized-journal-prompts.ts';
import '@/ai/flows/parse-activities-from-nl.ts';