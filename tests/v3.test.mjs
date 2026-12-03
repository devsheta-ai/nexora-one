import test from 'node:test';import assert from 'node:assert/strict';import {validate} from '../lib/core.mjs';
test('Kanban progress persists',()=>assert.equal(validate('tasks',{title:'Task',status:'progress'}).status,'progress'));
test('legacy tasks remain compatible',()=>assert.equal(validate('tasks',{title:'Task'}).status,'open'));
test('drive folder persists',()=>assert.equal(validate('drive',{title:'File',file:'data:text/plain;base64,YQ==',folder:'College'}).folder,'College'));
