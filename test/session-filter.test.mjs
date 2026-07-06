import assert from 'node:assert/strict';

import { shouldIncludeSessionForUser } from '../src/server.js';

assert.equal(shouldIncludeSessionForUser({ user: 'stefan' }, 'stefan'), true);
assert.equal(shouldIncludeSessionForUser({ user: 'rene' }, 'stefan'), false);
assert.equal(shouldIncludeSessionForUser(null, 'stefan'), false);
