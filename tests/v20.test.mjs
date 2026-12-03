import test from 'node:test';import assert from 'node:assert/strict';import {canManageGroup} from '../lib/all20.mjs';
test('only group owner manages membership',()=>{assert.equal(canManageGroup('a','a'),true);assert.equal(canManageGroup('a','b'),false);assert.equal(canManageGroup(null,null),false)});
