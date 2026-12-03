import test from 'node:test';import assert from 'node:assert/strict';import {validMutation,sameRecord} from '../lib/workspace38.mjs';
const id='12345678-1234-4234-8234-123456789abc';const m={id,operationId:id,module:'notes',method:'PUT',base:{title:'old'},data:{title:'new'}};
test('offline mutation validation',()=>{assert.ok(validMutation(m));assert.ok(validMutation({...m,method:'DELETE',data:undefined}));assert.ok(!validMutation({...m,module:'wallet'}));assert.ok(!validMutation({...m,id:'bad'}));});
test('conflict comparison ignores object key order but not changed values',()=>{assert.ok(sameRecord({a:1,b:[2,3]},{b:[2,3],a:1}));assert.ok(!sameRecord({a:1},{a:2}));assert.ok(!sameRecord({a:[1,2]},{a:[2,1]}));});
