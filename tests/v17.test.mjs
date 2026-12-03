import test from 'node:test';import assert from 'node:assert/strict';import {walletTrend,flowBranches,VERSION} from '../lib/integration17.mjs';import {readFileSync} from 'node:fs';
test('version matches package and UTF8 icons retained',()=>{assert.equal(JSON.parse(readFileSync(new URL('../package.json',import.meta.url))).version,VERSION);const s=readFileSync(new URL('../app/aurora.jsx',import.meta.url),'utf8');assert.ok(s.includes('₹')&&s.includes('◈')&&s.includes('aria-label="Notifications"'));assert.ok(!s.includes('AURORA OS 14.0'));});
test('wallet trend sorts dates and accumulates signed amounts',()=>{const rows=[{module:'wallet',data:{date:'2026-02-02',amount:2,kind:'expense'}},{module:'wallet',data:{date:'2026-02-01',amount:10,kind:'income'}}];assert.deepEqual(walletTrend(rows).map(x=>x.balance),[10,8]);});
test('empty wallet trend',()=>assert.deepEqual(walletTrend([]),[]));
test('workflow branches preserve legacy target',()=>assert.deepEqual(flowBranches({target:'tasks'}),[{label:'True',actions:['tasks']},{label:'False',actions:[]}]));
test('workflow false branch visible',()=>assert.deepEqual(flowBranches({targets:['tasks'],elseTargets:['mail']})[1].actions,['mail']));
