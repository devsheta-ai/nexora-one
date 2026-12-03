import test from 'node:test';import assert from 'node:assert/strict';import {moveItem,crossRecord,streamFrames} from '../lib/final.mjs';
test('visual action reorder',()=>assert.deepEqual(moveItem(['tasks','mail','calendar'],0,2),['mail','calendar','tasks']));
test('invalid reorder preserves sequence',()=>assert.deepEqual(moveItem(['a'], -1,0),['a']));
test('cross-app copy strips unrelated fields',()=>assert.deepEqual(crossRecord('tasks',{title:'Note',body:'Text',file:'secret'}),{title:'Note',body:'Text',date:'',status:'open'}));
test('invalid cross-app target',()=>assert.throws(()=>crossRecord('admin',{})));
test('stream preserves partial frame',()=>assert.deepEqual(streamFrames('data: {"text":"hi"}\n\ndata: {'),{rest:'data: {',events:[{text:'hi'}]}));
