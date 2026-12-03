import test from 'node:test';import assert from 'node:assert/strict';import {dueDates} from '../lib/recurring18.mjs';
test('no future renewals',()=>assert.deepEqual(dueDates('2026-01-01','2026-01-31'),[]));
test('catch up missed months',()=>assert.deepEqual(dueDates('2026-01-01','2026-04-01'),['2026-02-01','2026-03-01','2026-04-01']));
test('catch up bounded',()=>assert.equal(dueDates('2020-01-01','2026-01-01').length,24));
test('leap month clamp',()=>assert.deepEqual(dueDates('2024-01-31','2024-03-01'),['2024-02-29']));
