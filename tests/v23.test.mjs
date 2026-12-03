import test from 'node:test';import assert from 'node:assert/strict';import {widgetRect,widgetLayout,snapshotFrame} from '../lib/workspace23.mjs';
test('widget clamps outside viewport',()=>assert.deepEqual(widgetRect({x:999,y:-5,width:300,height:200},800,600),{x:500,y:0,width:300,height:200}));
test('widget rejects invalid dimensions',()=>assert.deepEqual(widgetRect({width:NaN,height:'bad'},800,600),{x:0,y:0,width:300,height:220}));
test('layout accepts known widgets only',()=>assert.deepEqual(Object.keys(widgetLayout({wallet:{},unknown:{}},800,600)),['wallet']));
test('SSE frame escapes newlines',()=>assert.equal(snapshotFrame({text:'a\nb'}),'data: {"text":"a\\nb"}\n\n'));
