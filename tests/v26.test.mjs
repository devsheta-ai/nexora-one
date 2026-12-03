import test from 'node:test';import assert from 'node:assert/strict';import {canEditMessage,searchMessages} from '../lib/connect26.mjs';
test('only sender gets edit controls',()=>{assert.equal(canEditMessage({sender:'A@x'},'a@x'),true);assert.equal(canEditMessage({sender:'b@x'},'a@x'),false);assert.equal(canEditMessage({},''),false)});
test('message search is case insensitive and handles invalid rows',()=>{assert.deepEqual(searchMessages([{body:'Hello'},{body:'Bye'},{}],' HEL '),[{body:'Hello'}])});
