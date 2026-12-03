import test from 'node:test';import assert from 'node:assert/strict';
import {routeChecks} from '../lib/access46.mjs';import {permitted} from '../lib/access454.mjs';
test('read receipt and membership changes require edit',()=>{assert.deepEqual(routeChecks('chat','read',null,'POST'),[['connect','edit']]);assert.deepEqual(routeChecks('groups','id','members','POST'),[['connect','edit']]);});
test('draft upsert requires create and edit',()=>assert.deepEqual(routeChecks('drafts','notes',null,'PUT'),[['notes','create'],['notes','edit']]));
test('unknown role and owner invalid operation fail closed',()=>{assert.equal(permitted('unknown',[],{},'notes'),false);assert.equal(permitted('owner',[],{},'notes','invalid'),false)});
