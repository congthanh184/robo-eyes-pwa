import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createState, applyState, stateName, stateDescription, STATE } from '../src/robo-eyes.js';

describe('apply_all_states', () => {
    for (let i = 0; i < STATE.COUNT; i++) {
        it(`state ${i} (${stateName(i)}) applies without error`, () => {
            const s = createState(320, 240, 50);
            applyState(s, i);
            const name = stateName(i);
            assert(name !== null);
            assert(name.length > 0);
        });
    }
});

describe('state_name', () => {
    it('returns UNKNOWN for out-of-range', () => {
        assert.equal(stateName(-1), 'UNKNOWN');
        assert.equal(stateName(STATE.COUNT), 'UNKNOWN');
    });
    it('has non-empty descriptions', () => {
        for (let i = 0; i < STATE.COUNT; i++) {
            const desc = stateDescription(i);
            assert(desc !== null);
            assert(desc.length > 0);
        }
    });
    it('returns null for out-of-range description', () => {
        assert.equal(stateDescription(-1), null);
        assert.equal(stateDescription(STATE.COUNT), null);
    });
});
