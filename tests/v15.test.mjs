import test from 'node:test';import assert from 'node:assert/strict';import {editorHTML,nodeMarkdown,branchTargets} from '../lib/productivity15.mjs';import {validate,effects} from '../lib/core.mjs';
test('editor escapes executable markup',()=>assert.equal(editorHTML('<img onerror=x>'),'<div>&lt;img onerror=x&gt;</div>'));
test('editor renders bold',()=>assert.equal(editorHTML('**hello**'),'<div><strong>hello</strong></div>'));
test('DOM conversion retains bold',()=>assert.equal(nodeMarkdown({tagName:'B',childNodes:[{nodeType:3,textContent:'hello'}]}),'**hello**'));
test('DOM conversion ignores scripts',()=>assert.equal(nodeMarkdown({tagName:'SCRIPT',childNodes:[{nodeType:3,textContent:'bad'}]}),''));
test('legacy false branch does nothing',()=>assert.deepEqual(branchTargets({target:'tasks'},false),[]));
test('fallback executes only on false condition',()=>{const r=validate('flow',{title:'rule',trigger:'tasks',target:'calendar',condition:'high',elseTargets:['mail']});assert.equal(effects([r],'tasks',{title:'a',priority:'low'})[0].module,'mail');assert.equal(effects([r],'tasks',{title:'a',priority:'high'})[0].module,'calendar')});
test('invalid fallback rejected',()=>assert.throws(()=>validate('flow',{title:'rule',trigger:'tasks',target:'calendar',elseTargets:['wallet']})));
