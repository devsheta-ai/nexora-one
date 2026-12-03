import test from 'node:test';import assert from 'node:assert/strict';import {anchoredDue,monthlyDate,groupInput,messageInput,uuidValid} from '../lib/mega19.mjs';
test('monthly anchor restores 31st',()=>assert.deepEqual(anchoredDue('2026-01-31',null,'2026-04-30'),['2026-02-28','2026-03-31','2026-04-30']));
test('catchup resumes after short month',()=>assert.deepEqual(anchoredDue('2026-01-31','2026-02-28','2026-03-31'),['2026-03-31']));
test('leap year anchor',()=>assert.equal(monthlyDate('2024-01-31',1),'2024-02-29'));
test('group email normalization',()=>assert.deepEqual(groupInput({title:' Test ',emails:'A@b.com,a@b.com'}),{title:'Test',emails:['a@b.com']}));
test('invalid group rejected',()=>assert.throws(()=>groupInput({title:'Test',emails:'bad'})));
test('message limits',()=>{assert.equal(messageInput(' hi '),'hi');assert.throws(()=>messageInput(' '));assert.throws(()=>messageInput('x'.repeat(4001)))});
test('invalid group id rejected',()=>assert.equal(uuidValid('bad'),false));
