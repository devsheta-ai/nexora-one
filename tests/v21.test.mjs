import test from 'node:test';import assert from 'node:assert/strict';import {typingActive,groupSnapshot} from '../lib/realtime21.mjs';
test('typing accepts booleans only',()=>{assert.equal(typingActive(true),true);assert.equal(typingActive(false),false);for(const v of ['true',1,null,undefined])assert.throws(()=>typingActive(v));});
test('snapshot exposes only typing email',()=>assert.deepEqual(groupSnapshot([{id:1}],[{email:'a@example.com',secret:1}]),{messages:[{id:1}],typing:['a@example.com']}));
