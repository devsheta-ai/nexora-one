import {test} from 'node:test';import assert from 'node:assert/strict';import {attachment} from '../lib/workspace29.mjs';
test('attachment accepts canonical base64',()=>assert.equal(attachment({name:'a.txt',data:'aGk='}).bytes.toString(),'hi'));
test('attachment rejects unsafe names and malformed data',()=>{for(const a of [{name:'../a',data:'aGk='},{name:'a',data:'a==='},{name:'a',data:''},{name:'a',data:Buffer.alloc(1048577).toString('base64')}])assert.throws(()=>attachment(a))});
test('optional attachment',()=>assert.equal(attachment(null),null));
