import test from 'node:test';import assert from 'node:assert/strict';import {allowedRole,particlePoint} from '../lib/workspace31.mjs';
test('privileged endpoints deny members and unknown roles',()=>{for(const role of ['member','unknown',undefined])for(const action of ['admin','roles','audit'])assert.equal(allowedRole(action,'GET',role),false)});
test('auditor can audit but not manage roles',()=>{assert.equal(allowedRole('audit','GET','auditor'),true);assert.equal(allowedRole('roles','PUT','auditor'),false);assert.equal(allowedRole('admin','GET','owner'),true)});
test('particle projection is finite and moves over time',()=>{const p=particlePoint(5,0,800,600);assert.ok(Object.values(p).every(Number.isFinite));assert.notDeepEqual(p,particlePoint(5,1000,800,600))});
