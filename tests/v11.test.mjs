import test from 'node:test';import assert from 'node:assert/strict';import {conditionMatches,swapWidgets,nextMonth} from '../lib/production.mjs';import {validate,effects} from '../lib/core.mjs';
test('legacy conditions always match',()=>assert.equal(conditionMatches({},{}),true));
test('condition rejects unmatched expense',()=>assert.equal(conditionMatches({condition:'expense'},{kind:'income'}),false));
test('conditional workflow executes only matching records',()=>{const rule=validate('flow',{title:'Rule',trigger:'tasks',target:'mail',condition:'high'});assert.equal(effects([rule],'tasks',{title:'x',priority:'normal'}).length,0);assert.equal(effects([rule],'tasks',{title:'x',priority:'high'}).length,1)});
test('widget swap',()=>assert.deepEqual(swapWidgets(['a','b'],'a','b'),['b','a']));
test('invalid widget ignored',()=>assert.deepEqual(swapWidgets(['a'],'a','x'),['a']));
test('month end clamp',()=>assert.equal(nextMonth('2024-01-31'),'2024-02-29'));
test('year rollover',()=>assert.equal(nextMonth('2025-12-31'),'2026-01-31'));
