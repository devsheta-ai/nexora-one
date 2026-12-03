import test from 'node:test';import assert from 'node:assert/strict';import {subtasks,previewType,taskProgress} from '../lib/ultimate16.mjs';import {validate} from '../lib/core.mjs';
test('subtasks normalized and persisted by validator',()=>assert.deepEqual(validate('tasks',{title:'Task',subtasks:[{title:' A ',done:true},{title:''}]}).subtasks,[{title:'A',done:true}]));
test('subtask limit',()=>assert.equal(subtasks(Array(40).fill({title:'x'})).length,30));
test('legacy task',()=>assert.deepEqual(validate('tasks',{title:'Old'}).subtasks,[]));
test('preview rejects active content',()=>assert.equal(previewType('data:text/html;base64,AAAA'),null));
test('text preview accepted',()=>assert.equal(previewType('data:text/plain;base64,SGk='),'text/plain'));
test('task progress',()=>assert.deepEqual(taskProgress([{done:true},{done:false}]),{done:1,total:2}));
