import test from 'node:test';
import assert from 'node:assert/strict';
import {docxText} from '../lib/docx14.mjs';
import {documentParts} from '../lib/ai13.mjs';
const fixture=Buffer.from('UEsDBBQAAAAIAIYTg11D8YeeNgAAAEsAAAARAAAAd29yZC9kb2N1bWVudC54bWyzKbdKyU8uzU3NK7GzKbcqABFFIKLEziM1JydfQS0xt8BaoTy/KCfFRh8kDCKLwGQBmIRrBwBQSwECFAMUAAAACACGE4NdQ/GHnjYAAABLAAAAEQAAAAAAAAAAAAAAgAEAAAAAd29yZC9kb2N1bWVudC54bWxQSwUGAAAAAAEAAQA/AAAAZQAAAAAA','base64');
test('DOCX compressed text extraction',()=>assert.equal(docxText(fixture),'Hello & world'));
test('DOCX document analysis parts',()=>assert.equal(documentParts({filename:'a.docx',file:'data:application/octet-stream;base64,'+fixture.toString('base64')},'Question')[1].text,'Hello & world'));
test('reject invalid archive',()=>assert.throws(()=>docxText(Buffer.from('bad'))));
test('reject oversized archive',()=>assert.throws(()=>docxText(Buffer.alloc(2100001))));
