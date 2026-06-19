import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createState, stepLogic, applyState, draw, STATE } from '../src/robo-eyes.js';

function hasCanvas() {
    try {
        new OffscreenCanvas(1, 1);
        return true;
    } catch {
        return false;
    }
}

describe('canvas_rendering', () => {
    it('produces non-black pixels after drawing eyes', { skip: !hasCanvas() }, () => {
        const s = createState(100, 100, 60);
        const canvas = new OffscreenCanvas(100, 100);
        const ctx = canvas.getContext('2d');
        applyState(s, STATE.CALM);
        stepLogic(s, 0, 0);
        draw(s, ctx);
        const data = ctx.getImageData(0, 0, 100, 100).data;
        const hasWhite = Array.from(data).some(v => v !== 0);
        assert(hasWhite);
    });

    it('all 14 states render without error', { skip: !hasCanvas() }, () => {
        for (let i = 0; i < STATE.COUNT; i++) {
            const s = createState(100, 100, 60);
            const canvas = new OffscreenCanvas(100, 100);
            const ctx = canvas.getContext('2d');
            applyState(s, i);
            stepLogic(s, 0, 0);
            draw(s, ctx);
            const data = ctx.getImageData(0, 0, 100, 100).data;
            const hasWhite = Array.from(data).some(v => v !== 0);
            assert(hasWhite, `state ${i} produced all-black canvas`);
        }
    });
});
