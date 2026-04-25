import { config } from 'dotenv';
config();

import '@/ai/flows/generate-disease-summary.ts';
import '@/ai/flows/suggest-further-actions.ts';
import '@/ai/flows/diagnose-plant-flow.ts';
import '@/ai/flows/generate-disease-details.ts';
