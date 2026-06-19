import RoboEyesCanvas from './RoboEyesCanvas';

export default function App() {
    return (
        <div style={{ width: '100%', height: '100%', background: '#000', position: 'relative' }}>
            <RoboEyesCanvas />
            <div
                id="label"
                style={{
                    position: 'fixed',
                    bottom: 12,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    fontFamily: 'monospace',
                    fontSize: 14,
                    color: '#0ff',
                    textShadow: '0 0 4px #0ff',
                    pointerEvents: 'none',
                    whiteSpace: 'nowrap',
                }}
            >
                CALM
            </div>
        </div>
    );
}
