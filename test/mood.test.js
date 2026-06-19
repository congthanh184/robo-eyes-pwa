import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createState, setMood, MOOD } from '../src/robo-eyes.js';

describe('mood_flags', () => {
    it('set happy clears tired and angry', () => {
        const s = createState(320, 240, 50);
        setMood(s, MOOD.HAPPY);
        assert(s.happy);
        assert(!s.tired);
        assert(!s.angry);
    });

    it('set tired clears happy and angry', () => {
        const s = createState(320, 240, 50);
        setMood(s, MOOD.TIRED);
        assert(s.tired);
        assert(!s.happy);
        assert(!s.angry);
    });

    it('set angry clears tired and happy', () => {
        const s = createState(320, 240, 50);
        setMood(s, MOOD.ANGRY);
        assert(s.angry);
        assert(!s.tired);
        assert(!s.happy);
    });
});
