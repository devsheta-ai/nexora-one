import test from 'node:test';import assert from 'node:assert/strict';import {validRestrictions,allowed,routeModules} from '../lib/access452.mjs';
test('restrictions validate known unique apps',()=>{assert.ok(validRestrictions(['notes','wallet']));assert.ok(!validRestrictions(['notes','notes']));assert.ok(!validRestrictions(['admin']));});
test('restrictions deny app without overriding owner',()=>{assert.equal(allowed('member',['notes'],'notes'),false);assert.equal(allowed('owner',['notes'],'notes'),true);assert.equal(allowed('viewer',[],'notes'),true)});
test('related routes map to restricted apps',()=>{assert.deepEqual(routeModules('chat-file'),['connect']);assert.deepEqual(routeModules('shares'),['drive']);assert.deepEqual(routeModules('renew-schedules'),['wallet']);});
