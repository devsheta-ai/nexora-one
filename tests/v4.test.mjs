import {test} from 'node:test';import assert from 'node:assert/strict';import {validate,effects} from '../lib/core.mjs';
test('notes retain tags and pin',()=>{const d=validate('notes',{title:'A',tags:'college',pinned:true});assert.equal(d.tags,'college');assert.equal(d.pinned,true)});
test('legacy task default and priority',()=>{assert.equal(validate('tasks',{title:'A'}).priority,'normal');assert.equal(validate('tasks',{title:'A',priority:'high'}).priority,'high')});
test('wallet category',()=>assert.equal(validate('wallet',{title:'A',amount:2,category:'Food'}).category,'Food'));
test('disabled workflow ignored; legacy enabled',()=>{const r={title:'A',trigger:'tasks',target:'mail'};assert.equal(effects([r,{...r,enabled:false}],'tasks',{title:'B'}).length,1)});
