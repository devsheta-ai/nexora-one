import test from 'node:test';import assert from 'node:assert/strict';import {reorderBranch} from '../lib/flow30.mjs';
test('drag reorder retains all actions',()=>assert.deepEqual(reorderBranch(['tasks','mail','calendar'],0,2),['mail','calendar','tasks']));
test('invalid drag leaves actions unchanged',()=>assert.deepEqual(reorderBranch(['tasks','mail'],-1,1),['tasks','mail']));
