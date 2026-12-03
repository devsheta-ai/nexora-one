import test from 'node:test';import assert from 'node:assert/strict';import {offlineCreate,validOperation} from '../lib/workspace32.mjs';
test('offline create restricted to supported records',()=>{assert.equal(offlineCreate('notes',{title:'A'}),true);assert.equal(offlineCreate('wallet',{title:'A'}),false);assert.equal(offlineCreate('docs',{title:'A',file:'x'}),false);});
test('offline operation validates UUID',()=>{assert.equal(validOperation('12345678-1234-4234-8234-123456789abc'),true);assert.equal(validOperation('bad'),false);});
