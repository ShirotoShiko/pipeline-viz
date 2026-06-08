export default function PlayButton({ isPlaying, onPlay, onStop, disabled }) {
  return (
    <div style={{
      position: 'absolute',
      top: '16px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 10,
    }}>
      <button
        onClick={isPlaying ? onStop : onPlay}
        disabled={disabled}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '10px 20px',
          background: isPlaying ? '#6b1a1a' : '#1a3a6b',
          border: `1px solid ${isPlaying ? '#c43a3a' : '#2a5abf'}`,
          borderRadius: '8px',
          color: '#ffffff',
          fontSize: '14px',
          fontWeight: 600,
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.5 : 1,
          transition: 'background 0.2s, border-color 0.2s',
          boxShadow: isPlaying
            ? '0 0 12px rgba(196,58,58,0.4)'
            : '0 0 12px rgba(42,90,191,0.4)',
          fontFamily: 'inherit',
        }}
      >
        {isPlaying ? (
          <>
            <span style={{ fontSize: '16px' }}>⏹</span>
            再生を停止
          </>
        ) : (
          <>
            <span style={{ fontSize: '16px' }}>▶</span>
            API処理フローを再生
          </>
        )}
      </button>
    </div>
  );
}
