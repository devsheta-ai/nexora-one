import test from 'node:test';import assert from 'node:assert/strict';import {animations,animationIndex,animationDuration} from '../lib/spatial35.mjs';
test('five selectable animation modes',()=>{assert.equal(new Set(animations).size,5);animations.forEach((a,i)=>assert.equal(animationIndex(a),i))});
test('invalid stored animation falls back safely',()=>{assert.equal(animationIndex(null),0);assert.equal(animationIndex('unknown'),0);assert.equal(animationDuration,180)});
