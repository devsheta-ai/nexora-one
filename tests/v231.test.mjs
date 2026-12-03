import test from 'node:test';import assert from 'node:assert/strict';import {moveWidget,safeLayout,boundedWidget} from '../lib/workspace23.mjs';
const defaults={wallet:{x:0,y:0,width:250,height:200},tasks:{x:0,y:220,width:250,height:200},calendar:{x:750,y:0,width:250,height:200},activity:{x:750,y:220,width:250,height:200}};
test('overlapping move rejected',()=>assert.equal(moveWidget(defaults,'calendar',{...defaults.activity},1000,600),defaults));
test('overlapping resize rejected',()=>assert.equal(moveWidget(defaults,'calendar',{...defaults.calendar,height:300},1000,600),defaults));
test('valid move accepted',()=>assert.equal(moveWidget(defaults,'calendar',{...defaults.calendar,x:500},1000,600).calendar.x,500));
test('partial saved layout resets',()=>assert.equal(safeLayout({wallet:defaults.wallet},defaults,1000,600),defaults));
test('overlapping saved layout resets',()=>assert.equal(safeLayout({...defaults,calendar:defaults.activity},defaults,1000,600),defaults));
test('valid saved layout retained',()=>assert.deepEqual(safeLayout(defaults,defaults,1000,600),defaults));
test('small bounds respected',()=>assert.deepEqual(boundedWidget({},100,80),{x:0,y:0,width:100,height:80}));
