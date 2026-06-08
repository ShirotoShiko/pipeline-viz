import { NODE_COLORS, DEFAULT_COLOR } from '../constants/colors';

export default function DetailPanel({ node, onClose }) {
  const isOpen = !!node;
  const data = node?.data || {};
  const { label = '', sublabel = '', nodeType = '', detail = {} } = data;
  const { description = '', code = '', fields = [] } = detail;
  const colors = NODE_COLORS[nodeType] || DEFAULT_COLOR;

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        height: '100%',
        width: '360px',
        background: '#161b22',
        borderLeft: '1px solid #30363d',
        zIndex: 20,
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div style={{
        padding: '16px 18px',
        borderBottom: '1px solid #30363d',
        background: colors.bg,
        borderLeft: `4px solid ${colors.border}`,
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '16px', fontWeight: 700, color: '#ffffff', wordBreak: 'break-word' }}>
              {label}
            </div>
            {sublabel && (
              <div style={{ fontSize: '12px', opacity: 0.75, color: '#ffffff', marginTop: '2px' }}>
                {sublabel}
              </div>
            )}
            {nodeType && (
              <span style={{
                display: 'inline-block',
                marginTop: '6px',
                padding: '2px 8px',
                background: 'rgba(255,255,255,0.15)',
                borderRadius: '4px',
                fontSize: '11px',
                color: '#ffffff',
                fontWeight: 500,
              }}>
                {nodeType}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'rgba(255,255,255,0.7)',
              cursor: 'pointer',
              fontSize: '20px',
              lineHeight: 1,
              padding: '0 0 0 8px',
              flexShrink: 0,
            }}
            aria-label="閉じる"
          >
            ×
          </button>
        </div>
      </div>

      {/* Body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '16px' }}>

        {description && (
          <section>
            <SectionTitle>概要</SectionTitle>
            <p style={{ fontSize: '13px', color: '#c9d1d9', lineHeight: 1.6 }}>{description}</p>
          </section>
        )}

        {fields.length > 0 && (
          <section>
            <SectionTitle>詳細情報</SectionTitle>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
              <tbody>
                {fields.map((f, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #21262d' }}>
                    <td style={{ padding: '6px 8px 6px 0', color: '#8b949e', whiteSpace: 'nowrap', verticalAlign: 'top', width: '40%' }}>
                      {f.key}
                    </td>
                    <td style={{ padding: '6px 0', color: '#c9d1d9', wordBreak: 'break-all' }}>
                      {f.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {code && (
          <section>
            <SectionTitle>コード</SectionTitle>
            <pre style={{
              background: '#0d1117',
              border: '1px solid #30363d',
              borderRadius: '6px',
              padding: '12px',
              fontSize: '11px',
              color: '#c9d1d9',
              overflowX: 'auto',
              lineHeight: 1.6,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-all',
            }}>
              {code}
            </pre>
          </section>
        )}
      </div>
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <div style={{
      fontSize: '11px',
      fontWeight: 700,
      color: '#8b949e',
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      marginBottom: '8px',
    }}>
      {children}
    </div>
  );
}
