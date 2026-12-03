import test from 'node:test';import assert from 'node:assert/strict';import {replyId,unreadCount,replyPreview} from '../lib/unified27.mjs';
test('reply validates UUID',()=>{assert.equal(replyId('bad'),null);assert.equal(replyId('12345678-1234-1234-1234-123456789abc'),'12345678-1234-1234-1234-123456789abc')});
test('unread counts only incoming unread peer messages',()=>{assert.equal(unreadCount([{sender:'b',recipient:'a'},{sender:'b',recipient:'a',read_at:'now'},{sender:'c',recipient:'a'},{sender:'a',recipient:'b'}],'a','b'),1)});
test('self chat not unread',()=>assert.equal(unreadCount([{sender:'a',recipient:'a'}],'a','a'),0));
test('reply preview handles deleted messages and bounds text',()=>{assert.equal(replyPreview([],1),'Message unavailable');assert.equal(replyPreview([{id:1,body:'x'.repeat(200)}],1).length,120)});
