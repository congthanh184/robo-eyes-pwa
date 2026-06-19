import { useRef, useEffect, useCallback } from 'react';
import { createState, update, applyState, stateName, STATE } from './robo-eyes.js';

const W = 320;
const H = 240;

const STATE_COLORS = [
    '#aaa', '#ff0', '#88f', '#f44', '#0ff', '#f80',
    '#8f8', '#0ff', '#f80', '#ff0', '#faa', '#faa',
    '#0f8', '#f0f',
];

const REFIRE_STATES = new Set([STATE.CONFUSED, STATE.LAUGH]);

export default function RoboEyesCanvas() {
    const canvasRef = useRef(null);
    const stateRef = useRef(createState(W, H, 50));

    useEffect(() => {
        const s = stateRef.current;
        const canvas = canvasRef.current;
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext('2d');

        let stateIdx = 0;
        let stateTimer = 0;
        const label = document.getElementById('label');

        function setLabel(text, color) {
            if (label) {
                label.textContent = text;
                label.style.color = color;
            }
        }

        let raf;

        function step(nowMs) {
            if (nowMs >= stateTimer) {
                applyState(s, stateIdx);
                setLabel(stateName(stateIdx), STATE_COLORS[stateIdx]);
                stateTimer = nowMs + 4000;
                if (REFIRE_STATES.has(stateIdx)) {
                    setTimeout(() => applyState(s, stateIdx), 700);
                }
                stateIdx = (stateIdx + 1) % STATE.COUNT;
            }
            update(s, ctx, nowMs);
            raf = requestAnimationFrame(step);
        }

        raf = requestAnimationFrame(step);
        return () => cancelAnimationFrame(raf);
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                display: 'block',
                width: '100dvw',
                height: '100dvh',
                objectFit: 'contain',
                imageRendering: 'pixelated',
            }}
        />
    );
}
