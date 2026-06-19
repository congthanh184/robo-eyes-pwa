import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createState, STATE } from '../src/robo-eyes.js';

describe('init_defaults', () => {
    const s = createState(320, 240, 50);

    it('default width 90', () => assert.equal(s.eyeLWDef, 90));
    it('default height 90', () => assert.equal(s.eyeLHDef, 90));
    it('default space 25', () => assert.equal(s.spaceDef, 25));
    it('default br 20', () => assert.equal(s.eyeLBRDef, 20));
    it('both eyes open', () => assert(s.eyeLOpen && s.eyeROpen));
    it('autoblinker off', () => assert.equal(s.autoblinker, false));
    it('no mood flags', () => assert(!s.tired && !s.angry && !s.happy && !s.frozen && !s.scary));
    it('left eye x default > 0', () => assert(s.eyeLXDef > 0));
    it('left eye y default > 0', () => assert(s.eyeLYDef > 0));
    it('both eyes same y', () => assert.equal(s.eyeLYDef, s.eyeRYDef));
    it('right eye right of left', () => assert(s.eyeRXDef > s.eyeLXDef));
});
