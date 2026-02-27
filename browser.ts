// src/mocks/browser.ts
// Browser-side MSW worker — used in development so client components
// fetch from the fake API instead of a real backend.

import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

export const worker = setupWorker(...handlers);