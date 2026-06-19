import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createState, stepLogic, setAutoblinker } from '../src/robo-eyes.js';

describe('blink_sm', () => {
    it('full blink lifecycle: close -> hold -> reopen', () => {
        const s = createState(320, 240, 50);
        setAutoblinker(s, true, 5000, 0);
        assert.equal(s.blinkTimerMs, 0);

        stepLogic(s, 0, 0);
        assert(s.blinkActive);

        let frames = 0;
        while (s.blinkClosing && frames < 50) {
            stepLogic(s, frames * 20, 0);
            frames++;
        }
        assert(!s.blinkClosing);
        assert(s.eyeLHCur <= 5);

        let t = frames * 20;
        while (s.blinkActive && frames < 200) {
            t += 20;
            stepLogic(s, t, 0);
            frames++;
        }
        assert(!s.blinkActive);

        for (let i = 0; i < 20; i++) {
            t += 20;
            stepLogic(s, t, 0);
        }
        assert(s.eyeLHCur > 80);
    });
});
