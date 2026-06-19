import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createState, stepLogic, setWidth, setHeight } from '../src/robo-eyes.js';

describe('step_logic_tween', () => {
    it('width/height converges to target', () => {
        const s = createState(320, 240, 50);
        setWidth(s, 120, 120);
        setHeight(s, 60, 60);
        for (let i = 0; i < 100; i++) {
            stepLogic(s, i * 20, 0);
        }
        assert(s.eyeLWCur > 110);
        assert(s.eyeLHCur > 55 && s.eyeLHCur <= 65);
    });
});
