// src/mocks/node.ts
// Node-side MSW server — used in Vitest tests so fetch calls are intercepted
// without ever hitting the network.

import { setupServer } from 'msw/node';
import { handlers } from './handlers';

export const server = setupServer(...handlers);