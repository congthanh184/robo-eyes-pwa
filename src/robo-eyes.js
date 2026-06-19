export const MOOD = { DEFAULT: 0, TIRED: 1, ANGRY: 2, HAPPY: 3, FROZEN: 4, SCARY: 5, CURIOUS: 6, SURPRISE: 7 };

export const POS = {
    DEFAULT: 0, N: 1, NE: 2, E: 3, SE: 4, S: 5, SW: 6, W: 7, NW: 8,
};

export const STATE = {
    CALM: 0, HAPPY: 1, TIRED: 2, ANGRY: 3, FROZEN: 4, SCARY: 5,
    CURIOUS: 6, LISTENING: 7, CONFUSED: 8, LAUGH: 9,
    WINK_RIGHT: 10, WINK_LEFT: 11, SWEAT: 12, SURPRISE: 13,
    COUNT: 14,
};

const STATE_NAMES = [
    'CALM', 'HAPPY', 'TIRED', 'ANGRY', 'FROZEN', 'SCARY',
    'CURIOUS', 'LISTENING', 'CONFUSED', 'LAUGH',
    'WINK_RIGHT', 'WINK_LEFT', 'SWEAT', 'SURPRISE',
];

const STATE_DESCS = [
    'Relaxed, neutral expression with gentle auto-blinking.',
    'Joyful curved eyes with curious, lively movement.',
    'Droopy eyelids and slow, heavy blinks.',
    'V-shaped brows and an intense, unwavering stare.',
    'Wide shocked eyes with a rapid horizontal tremor.',
    'Fearful squint with vertical trembling.',
    'Attentive eyes that grow larger when looking sideways.',
    'Engaged roaming eyes that actively dart around.',
    'Puzzled expression with alternating eye tilt.',
    'Amused bouncing eyes with a happy expression.',
    'Playful right-eye wink.',
    'Playful left-eye wink.',
    'Nervous expression with animated sweat drops.',
    'Wide round eyes conveying a startled reaction.',
];

export function stateName(s) {
    if (s < 0 || s >= STATE.COUNT) return 'UNKNOWN';
    return STATE_NAMES[s];
}

export function stateDescription(s) {
    if (s < 0 || s >= STATE.COUNT) return null;
    return STATE_DESCS[s];
}

function scX(s) { return s.screenW - s.eyeLWCur - s.spaceCur - s.eyeRWCur; }
function scY(s) { return s.screenH - s.eyeLHDef - 12; }

function avg(a, b) { return (a * 3 + b) / 4 | 0; }
function avg3(a, b, c) { return (a * 3 + b + c) / 4 | 0; }

export function createState(screenW, screenH, fps) {
    const lw = 90, lh = 90, rw = 90, rh = 90, br = 20, sp = 25;
    const lxd = (screenW - (lw + sp + rw)) / 2 | 0;
    const lyd = (screenH - lh) / 2 | 0;
    const rxd = lxd + lw + sp;
    const ryd = lyd;

    return {
        screenW, screenH,
        frameIntervalMs: fps > 0 ? 1000 / fps : 20,
        fpsTimerMs: 0,

        tired: false, angry: false, happy: false, curious: false,
        frozen: false, scary: false, surprise: false, cyclops: false,

        eyeLOpen: true, eyeROpen: true,

        eyeLWDef: lw, eyeLHDef: lh, eyeRWDef: rw, eyeRHDef: rh,
        eyeLWCur: lw, eyeLHCur: 1,
        eyeLWNext: lw, eyeLHNext: lh,
        eyeLHOffset: 0,
        eyeLBRDef: br, eyeLBRCur: br, eyeLBRNext: br,

        eyeRWCur: rw, eyeRHCur: 1,
        eyeRWNext: rw, eyeRHNext: rh,
        eyeRHOffset: 0,
        eyeRBRDef: br, eyeRBRCur: br, eyeRBRNext: br,

        eyeLXDef: lxd, eyeLYDef: lyd,
        eyeLX: lxd, eyeLY: lyd,
        eyeLXNext: lxd, eyeLYNext: lyd,

        eyeRXDef: rxd, eyeRYDef: ryd,
        eyeRX: rxd, eyeRY: ryd,
        eyeRXNext: rxd, eyeRYNext: ryd,

        spaceDef: sp, spaceCur: sp, spaceNext: sp,

        eyelidsTiredH: 0, eyelidsTiredHNext: 0,
        eyelidsAngryH: 0, eyelidsAngryHNext: 0,
        eyelidsHappyBottomL: 0, eyelidsHappyBottomLNext: 0,
        eyelidsHappyBottomR: 0, eyelidsHappyBottomRNext: 0,
        eyelidsScaryH: 0, eyelidsScaryHNext: 0,

        hFlicker: false, hFlickerAlt: false, hFlickerAmp: 0,
        vFlicker: false, vFlickerAlt: false, vFlickerAmp: 0,

        autoblinker: false,
        blinkIntervalMs: 3000, blinkVariationMs: 4000,
        blinkTimerMs: 0, blinkActive: false,
        blinkClosing: false, blinkHoldMs: 50, blinkHoldStartMs: 0,

        idle: false,
        idleIntervalMs: 2000, idleVariationMs: 3000,
        idleTimerMs: 0,

        confused: false, confusedTimerMs: 0,
        confusedDurationMs: 500, confusedToggle: true,

        laugh: false, laughTimerMs: 0,
        laughDurationMs: 500, laughToggle: true,

        winkLeft: false, winkRight: false,
        winkActive: false, winkClosing: false,
        winkTimerMs: 0, winkDurationMs: 300,

        sweat: false, sweatYL: 0, sweatYR: 0, sweatTimerMs: 0,

        surpriseDartTimerMs: 0, surpriseDartIntervalMs: 1500,
    };
}

export function setWidth(s, left, right) {
    s.eyeLWNext = left; s.eyeLWDef = left;
    s.eyeRWNext = right; s.eyeRWDef = right;
}

export function setHeight(s, left, right) {
    s.eyeLHNext = left; s.eyeLHDef = left;
    s.eyeRHNext = right; s.eyeRHDef = right;
}

export function setBorderRadius(s, left, right) {
    s.eyeLBRNext = left; s.eyeLBRDef = left;
    s.eyeRBRNext = right; s.eyeRBRDef = right;
}

export function setSpaceBetween(s, space) {
    s.spaceNext = space; s.spaceDef = space;
}

export function setCyclops(s, on) {
    s.cyclops = on;
}

export function setMood(s, mood) {
    s.tired = mood === MOOD.TIRED;
    s.angry = mood === MOOD.ANGRY;
    s.happy = mood === MOOD.HAPPY;
    s.frozen = mood === MOOD.FROZEN;
    s.scary = mood === MOOD.SCARY;
    s.surprise = mood === MOOD.SURPRISE;
    s.curious = mood === MOOD.CURIOUS;
    if (s.surprise) {
        s.surpriseDartTimerMs = 0;
        s.surpriseDartIntervalMs = 1500;
    }
    if (s.frozen) { setHFlicker(s, true, 15); }
    else { setHFlicker(s, false, 0); }
    if (s.scary) { setVFlicker(s, true, 8); }
    else if (!s.laugh) { setVFlicker(s, false, 0); }
}

export function setPosition(s, pos) {
    const cx = scX(s), cy = scY(s);
    switch (pos) {
        case POS.N:  s.eyeLXNext = cx / 2 | 0; s.eyeLYNext = 0; break;
        case POS.NE: s.eyeLXNext = cx; s.eyeLYNext = 0; break;
        case POS.E:  s.eyeLXNext = cx; s.eyeLYNext = cy / 2 | 0; break;
        case POS.SE: s.eyeLXNext = cx; s.eyeLYNext = cy; break;
        case POS.S:  s.eyeLXNext = cx / 2 | 0; s.eyeLYNext = cy; break;
        case POS.SW: s.eyeLXNext = 0; s.eyeLYNext = cy; break;
        case POS.W:  s.eyeLXNext = 0; s.eyeLYNext = cy / 2 | 0; break;
        case POS.NW: s.eyeLXNext = 0; s.eyeLYNext = 0; break;
        default:     s.eyeLXNext = cx / 2 | 0; s.eyeLYNext = cy / 2 | 0; break;
    }
}

export function setCuriosity(s, on) { s.curious = on; }

export function openEyes(s) { s.eyeLOpen = true; s.eyeROpen = true; }

export function closeEyes(s) {
    s.eyeLHNext = 1; s.eyeRHNext = 1;
    s.eyeLOpen = false; s.eyeROpen = false;
}

export function setHFlicker(s, on, amplitude) {
    s.hFlicker = on; s.hFlickerAmp = amplitude;
}

export function setVFlicker(s, on, amplitude) {
    s.vFlicker = on; s.vFlickerAmp = amplitude;
}

export function setAutoblinker(s, on, intervalMs, variationMs) {
    s.autoblinker = on;
    s.blinkIntervalMs = intervalMs;
    s.blinkVariationMs = variationMs;
    if (on) { s.blinkTimerMs = 0; s.blinkActive = false; s.blinkClosing = false; }
}

export function setIdleMode(s, on, intervalMs, variationMs) {
    s.idle = on; s.idleIntervalMs = intervalMs; s.idleVariationMs = variationMs;
}

export function animConfused(s) { s.confused = true; }

export function animLaugh(s) { s.laugh = true; }

export function animWink(s, left, right) {
    if (!left && !right) return;
    s.winkLeft = left; s.winkRight = right;
    s.winkActive = true; s.winkClosing = true;
    s.winkDurationMs = 300; s.winkTimerMs = 0;
    s.autoblinker = false; s.idle = false;
}

export function setSweat(s, on) {
    s.sweat = on;
    if (on) { s.sweatYL = 5; s.sweatYR = 8; s.sweatTimerMs = 0; }
}

export function stepLogic(s, nowMs, randVal) {
    if (s.surprise) {
        const bw = 120, bh = 120;
        s.eyeLWNext = bw; s.eyeLHNext = bh;
        s.eyeRWNext = bw; s.eyeRHNext = bh;
        s.eyeLBRNext = bw / 2 | 0; s.eyeRBRNext = bw / 2 | 0;
        if (nowMs >= s.surpriseDartTimerMs) {
            const cx = s.screenW - bw - s.spaceCur - bw;
            const cy = s.screenH - bh - 12;
            switch (randVal % 5) {
                case 0: s.eyeLXNext = cx / 2 | 0; s.eyeLYNext = cy / 2 | 0; break;
                case 1: s.eyeLXNext = 0; s.eyeLYNext = cy / 2 | 0; break;
                case 2: s.eyeLXNext = cx; s.eyeLYNext = cy / 2 | 0; break;
                case 3: s.eyeLXNext = cx / 2 | 0; s.eyeLYNext = 0; break;
                case 4: s.eyeLXNext = cx / 2 | 0; s.eyeLYNext = cy; break;
            }
            s.surpriseDartTimerMs = nowMs + s.surpriseDartIntervalMs;
        }
    } else {
        s.eyeLWNext = s.eyeLWDef; s.eyeRWNext = s.eyeRWDef;
        s.eyeLBRNext = s.eyeLBRDef; s.eyeRBRNext = s.eyeRBRDef;
        if (!s.winkActive && !s.blinkActive) {
            s.eyeLHNext = s.eyeLHDef; s.eyeRHNext = s.eyeRHDef;
        }
    }

    if (s.curious) {
        if (s.eyeLXNext <= 10) s.eyeLHOffset = 20;
        else if (s.eyeLXNext >= (scX(s) - 10) && s.cyclops) s.eyeLHOffset = 20;
        else s.eyeLHOffset = 0;
        s.eyeRHOffset = (s.eyeRXNext >= s.screenW - s.eyeRWCur - 10) ? 20 : 0;
    } else {
        s.eyeLHOffset = 0; s.eyeRHOffset = 0;
    }

    s.eyeLHCur = avg3(s.eyeLHCur, s.eyeLHNext, s.eyeLHOffset);
    s.eyeLY += (s.eyeLHDef - s.eyeLHCur) / 2 | 0;
    s.eyeLY -= s.eyeLHOffset / 2 | 0;

    s.eyeRHCur = avg3(s.eyeRHCur, s.eyeRHNext, s.eyeRHOffset);
    s.eyeRY += (s.eyeRHDef - s.eyeRHCur) / 2 | 0;
    s.eyeRY -= s.eyeRHOffset / 2 | 0;

    if (s.eyeLOpen && s.eyeLHCur <= 1 + s.eyeLHOffset) s.eyeLHNext = s.eyeLHDef;
    if (s.eyeROpen && s.eyeRHCur <= 1 + s.eyeRHOffset) s.eyeRHNext = s.eyeRHDef;

    s.eyeLWCur = avg(s.eyeLWCur, s.eyeLWNext);
    s.eyeRWCur = avg(s.eyeRWCur, s.eyeRWNext);
    s.spaceCur = avg(s.spaceCur, s.spaceNext);

    s.eyeLX = avg(s.eyeLX, s.eyeLXNext);
    s.eyeLY = avg(s.eyeLY, s.eyeLYNext);
    s.eyeRXNext = s.eyeLXNext + s.eyeLWCur + s.spaceCur;
    s.eyeRYNext = s.eyeLYNext;
    s.eyeRX = avg(s.eyeRX, s.eyeRXNext);
    s.eyeRY = avg(s.eyeRY, s.eyeRYNext);

    s.eyeLBRCur = avg(s.eyeLBRCur, s.eyeLBRNext);
    s.eyeRBRCur = avg(s.eyeRBRCur, s.eyeRBRNext);

    if (s.autoblinker && !s.blinkActive && !s.winkActive) {
        if (nowMs >= s.blinkTimerMs) { s.blinkActive = true; s.blinkClosing = true; }
    }

    if (s.laugh) {
        if (s.laughToggle) { setVFlicker(s, true, 12); s.laughTimerMs = nowMs; s.laughToggle = false; }
        else if (nowMs >= s.laughTimerMs + s.laughDurationMs) { setVFlicker(s, false, 0); s.laughToggle = true; s.laugh = false; }
    }

    if (s.confused) {
        if (s.confusedToggle) { setHFlicker(s, true, 30); s.confusedTimerMs = nowMs; s.confusedToggle = false; }
        else if (nowMs >= s.confusedTimerMs + s.confusedDurationMs) { setHFlicker(s, false, 0); s.confusedToggle = true; s.confused = false; }
    }

    if (s.idle && nowMs >= s.idleTimerMs) {
        const cx = scX(s), cy = scY(s);
        s.eyeLXNext = cx > 0 ? randVal % cx : 0;
        s.eyeLYNext = cy > 0 ? randVal % cy : 0;
        s.idleTimerMs = nowMs + s.idleIntervalMs + (randVal % (s.idleVariationMs > 0 ? s.idleVariationMs : 1));
    }

    if (s.hFlicker) {
        if (s.hFlickerAlt) { s.eyeLX += s.hFlickerAmp; s.eyeRX += s.hFlickerAmp; }
        else { s.eyeLX -= s.hFlickerAmp; s.eyeRX -= s.hFlickerAmp; }
        s.hFlickerAlt = !s.hFlickerAlt;
    }

    if (s.vFlicker) {
        if (s.vFlickerAlt) { s.eyeLY += s.vFlickerAmp; s.eyeRY += s.vFlickerAmp; }
        else { s.eyeLY -= s.vFlickerAmp; s.eyeRY -= s.vFlickerAmp; }
        s.vFlickerAlt = !s.vFlickerAlt;
    }

    if (s.cyclops) { s.eyeRWCur = 0; s.eyeRHCur = 0; s.spaceCur = 0; }

    if (s.blinkActive) {
        if (s.blinkClosing) {
            s.eyeLHNext = 1; s.eyeRHNext = 1;
            s.eyeLOpen = false; s.eyeROpen = false;
            if (s.eyeLHCur <= 3 && s.eyeRHCur <= 3) {
                s.blinkClosing = false;
                s.blinkHoldStartMs = nowMs;
            }
        } else if (nowMs >= s.blinkHoldStartMs + s.blinkHoldMs) {
            s.eyeLHNext = s.eyeLHDef; s.eyeRHNext = s.eyeRHDef;
            s.eyeLOpen = true; s.eyeROpen = true;
            s.blinkActive = false;
            if (s.autoblinker) {
                s.blinkTimerMs = nowMs + s.blinkIntervalMs + (randVal % (s.blinkVariationMs > 0 ? s.blinkVariationMs : 1));
            }
        }
    }

    if (s.winkActive) {
        if (s.winkClosing) {
            if (s.winkLeft) { s.eyeLHNext = 1; s.eyeLOpen = false; }
            if (s.winkRight) { s.eyeRHNext = 1; s.eyeROpen = false; }
            const lc = !s.winkLeft || s.eyeLHCur <= 3;
            const rc = !s.winkRight || s.eyeRHCur <= 3;
            if (lc && rc) { s.winkClosing = false; s.winkTimerMs = nowMs; }
        } else if (nowMs >= s.winkTimerMs + s.winkDurationMs) {
            if (s.winkLeft) { s.eyeLHNext = s.eyeLHDef; s.eyeLOpen = true; }
            if (s.winkRight) { s.eyeRHNext = s.eyeRHDef; s.eyeROpen = true; }
            s.winkActive = false; s.winkLeft = false; s.winkRight = false;
        }
    }

    if (s.sweat && nowMs >= s.sweatTimerMs + 50) {
        s.sweatYL += 2; s.sweatYR += 2;
        if (s.sweatYL > s.eyeLY + s.eyeLHCur + 10) s.sweatYL = 5;
        if (s.sweatYR > s.eyeRY + s.eyeRHCur + 10) s.sweatYR = 5;
        s.sweatTimerMs = nowMs;
    }

    if (s.tired) { s.eyelidsTiredHNext = s.eyeLHCur / 2 | 0; s.eyelidsAngryHNext = 0; }
    else { s.eyelidsTiredHNext = 0; }
    if (s.angry) { s.eyelidsAngryHNext = s.eyeLHCur / 2 | 0; s.eyelidsTiredHNext = 0; }
    else if (!s.tired) { s.eyelidsAngryHNext = 0; }
    if (s.happy) {
        s.eyelidsHappyBottomLNext = s.eyeLHCur / 2 | 0;
        s.eyelidsHappyBottomRNext = s.eyeRHCur / 2 | 0;
    } else { s.eyelidsHappyBottomLNext = 0; s.eyelidsHappyBottomRNext = 0; }
    if (s.scary) { s.eyelidsScaryHNext = s.eyeLHCur / 3 | 0; }
    else { s.eyelidsScaryHNext = 0; }

    s.eyelidsTiredH = avg(s.eyelidsTiredH, s.eyelidsTiredHNext);
    s.eyelidsAngryH = avg(s.eyelidsAngryH, s.eyelidsAngryHNext);
    s.eyelidsHappyBottomL = avg(s.eyelidsHappyBottomL, s.eyelidsHappyBottomLNext);
    s.eyelidsHappyBottomR = avg(s.eyelidsHappyBottomR, s.eyelidsHappyBottomRNext);
    s.eyelidsScaryH = avg(s.eyelidsScaryH, s.eyelidsScaryHNext);
}

export function draw(s, ctx) {
    const W = s.screenW, H = s.screenH;
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, W, H);

    function rr(x, y, w, h, r, color) {
        if (w <= 0 || h <= 0) return;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, r);
        ctx.fill();
    }

    function tri(x0, y0, x1, y1, x2, y2, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2);
        ctx.closePath();
        ctx.fill();
    }

    rr(s.eyeLX, s.eyeLY, s.eyeLWCur, s.eyeLHCur, s.eyeLBRCur, '#fff');
    if (!s.cyclops) {
        rr(s.eyeRX, s.eyeRY, s.eyeRWCur, s.eyeRHCur, s.eyeRBRCur, '#fff');
    }

    if (s.eyelidsTiredH > 0) {
        const th = s.eyelidsTiredH;
        if (!s.cyclops) {
            tri(s.eyeLX, s.eyeLY - 1, s.eyeLX + s.eyeLWCur, s.eyeLY - 1, s.eyeLX, s.eyeLY + th - 1, '#000');
            tri(s.eyeRX, s.eyeRY - 1, s.eyeRX + s.eyeRWCur, s.eyeRY - 1, s.eyeRX + s.eyeRWCur, s.eyeRY + th - 1, '#000');
        } else {
            const mid = s.eyeLX + s.eyeLWCur / 2 | 0;
            tri(s.eyeLX, s.eyeLY - 1, mid, s.eyeLY - 1, s.eyeLX, s.eyeLY + th - 1, '#000');
            tri(mid, s.eyeLY - 1, s.eyeLX + s.eyeLWCur, s.eyeLY - 1, mid, s.eyeLY + th - 1, '#000');
        }
    }

    if (s.eyelidsAngryH > 0) {
        const ah = s.eyelidsAngryH;
        if (!s.cyclops) {
            tri(s.eyeLX, s.eyeLY - 1, s.eyeLX + s.eyeLWCur, s.eyeLY - 1, s.eyeLX + s.eyeLWCur, s.eyeLY + ah - 1, '#000');
            tri(s.eyeRX, s.eyeRY - 1, s.eyeRX + s.eyeRWCur, s.eyeRY - 1, s.eyeRX, s.eyeRY + ah - 1, '#000');
        } else {
            const mid = s.eyeLX + s.eyeLWCur / 2 | 0;
            tri(s.eyeLX, s.eyeLY - 1, mid, s.eyeLY - 1, mid, s.eyeLY + ah - 1, '#000');
            tri(mid, s.eyeLY - 1, s.eyeLX + s.eyeLWCur, s.eyeLY - 1, mid, s.eyeLY + ah - 1, '#000');
        }
    }

    if (s.eyelidsHappyBottomL > 0) {
        const hb = s.eyelidsHappyBottomL;
        const by = s.eyeLY + s.eyeLHCur - hb + 1;
        rr(s.eyeLX - 1, by, s.eyeLWCur + 2, s.eyeLHDef, s.eyeLBRCur, '#000');
    }
    if (!s.cyclops && s.eyelidsHappyBottomR > 0) {
        const hb = s.eyelidsHappyBottomR;
        const by = s.eyeRY + s.eyeRHCur - hb + 1;
        rr(s.eyeRX - 1, by, s.eyeRWCur + 2, s.eyeRHDef, s.eyeRBRCur, '#000');
    }

    if (s.eyelidsScaryH > 0) {
        const sh = s.eyelidsScaryH;
        rr(s.eyeLX - 1, s.eyeLY - 1, s.eyeLWCur + 2, sh + 1, 0, '#000');
        if (!s.cyclops) rr(s.eyeRX - 1, s.eyeRY - 1, s.eyeRWCur + 2, sh + 1, 0, '#000');
    }

    if (s.sweat) {
        rr(s.eyeLX + s.eyeLWCur - 8, s.sweatYL, 6, 8, 3, '#fff');
        if (!s.cyclops) rr(s.eyeRX + 2, s.sweatYR, 6, 8, 3, '#fff');
    }
}

export function update(s, ctx, nowMs) {
    const dt = nowMs - s.fpsTimerMs;
    if (dt < s.frameIntervalMs) return;
    s.fpsTimerMs = nowMs;
    stepLogic(s, nowMs, Math.floor(Math.random() * 0x7fffffff));
    draw(s, ctx);
}

export function applyState(s, stateEnum) {
    setMood(s, MOOD.DEFAULT);
    setCuriosity(s, false);
    setIdleMode(s, false, 0, 0);
    setAutoblinker(s, false, 0, 0);
    setHFlicker(s, false, 0);
    setVFlicker(s, false, 0);
    setSweat(s, false);
    setPosition(s, POS.DEFAULT);
    openEyes(s);

    switch (stateEnum) {
        case STATE.CALM:
            setAutoblinker(s, true, 3000, 2000); break;
        case STATE.HAPPY:
            setMood(s, MOOD.HAPPY); setCuriosity(s, true); setIdleMode(s, true, 1500, 1000); break;
        case STATE.TIRED:
            setMood(s, MOOD.TIRED); setAutoblinker(s, true, 2500, 1000); break;
        case STATE.ANGRY:
            setMood(s, MOOD.ANGRY); break;
        case STATE.FROZEN:
            setMood(s, MOOD.FROZEN); break;
        case STATE.SCARY:
            setMood(s, MOOD.SCARY); break;
        case STATE.CURIOUS:
            setMood(s, MOOD.CURIOUS); setIdleMode(s, true, 1200, 800); break;
        case STATE.LISTENING:
            setIdleMode(s, true, 1500, 1000); setAutoblinker(s, true, 3000, 2000); break;
        case STATE.CONFUSED:
            animConfused(s); break;
        case STATE.LAUGH:
            setMood(s, MOOD.HAPPY); animLaugh(s); break;
        case STATE.WINK_RIGHT:
            setMood(s, MOOD.HAPPY); animWink(s, false, true); break;
        case STATE.WINK_LEFT:
            setMood(s, MOOD.HAPPY); animWink(s, true, false); break;
        case STATE.SWEAT:
            setMood(s, MOOD.SCARY); setSweat(s, true); break;
        case STATE.SURPRISE:
            setMood(s, MOOD.SURPRISE); break;
    }
}
