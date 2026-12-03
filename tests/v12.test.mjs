import test from 'node:test';import assert from 'node:assert/strict';import {pdfParts} from '../lib/ultimate12.mjs';
test('text analysis retained',()=>assert.equal(pdfParts({body:'hello'})[1].text,'hello'));
test('PDF provider payload',()=>{const data=Buffer.from('%PDF-1.7').toString('base64');assert.deepEqual(pdfParts({file:'data:application/pdf;base64,'+data})[1].inlineData,{mimeType:'application/pdf',data})});
test('reject forged PDF',()=>assert.throws(()=>pdfParts({file:'data:application/pdf;base64,YWJj'})));
test('reject non PDF',()=>assert.throws(()=>pdfParts({file:'data:text/html;base64,YWJj'})));
