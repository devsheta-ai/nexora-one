import test from 'node:test';import assert from 'node:assert/strict';import {provider,modelList,documentParts,markdownTokens,answerText} from '../lib/ai13.mjs';
test('model normalization and deduplication',()=>assert.deepEqual(modelList('models/a','a,b,invalid/path'),['a','b']));
test('fallback on 503',async()=>{let calls=[];const r=await provider([{text:'hi'}],{key:'fake',models:['a','b'],fetcher:async(url,opts)=>{calls.push(url);assert.equal(opts.headers['x-goog-api-key'],'fake');return new Response('{}',{status:calls.length===1?503:200})}});assert.equal(r.status,200);assert.equal(calls.length,2)});
test('no fallback on permission error',async()=>{let n=0;await assert.rejects(provider([],{key:'fake',models:['a','b'],fetcher:async()=>{n++;return new Response('{}',{status:403})}}),/403/);assert.equal(n,1)});
test('document TXT and question',()=>assert.deepEqual(documentParts({file:'data:text/plain;base64,aGk='},'Why?')[1],{text:'hi'}));
test('PDF validation',()=>{assert.throws(()=>documentParts({file:'data:application/pdf;base64,aGk='}));assert.equal(documentParts({file:'data:application/pdf;base64,JVBERi0='})[1].inlineData.mimeType,'application/pdf')});
test('markdown tokens remain text',()=>assert.deepEqual(markdownTokens('**bold** <script>'),[['strong','bold'],['text',' <script>']]));
test('exclude thought text',()=>assert.equal(answerText({candidates:[{content:{parts:[{thought:true,text:'hidden'},{text:'visible'}]}}]}),'visible'));
