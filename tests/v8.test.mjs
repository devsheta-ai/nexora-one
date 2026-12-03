import test from 'node:test';import assert from 'node:assert/strict';import {validate,effects} from '../lib/core.mjs';
test('ordered multiple actions',()=>{const r=validate('flow',{title:'Rule',trigger:'notes',target:'mail',targets:['calendar','mail']});assert.deepEqual(effects([r],'notes',{title:'A'}).map(x=>x.module),['calendar','mail']);});
test('reject unknown action',()=>assert.throws(()=>validate('flow',{title:'Rule',trigger:'notes',target:'mail',targets:['admin']})));
test('legacy single action',()=>assert.equal(effects([{title:'Rule',trigger:'notes',target:'mail'}],'notes',{title:'A'}).length,1));
