import { Handle, Position } from '@xyflow/react';
import { NODE_COLORS, DEFAULT_COLOR } from '../constants/colors';

export default function CustomNode({ data, selected }) {
  const { label = '', sublabel = '', nodeType = '', badges = [], highlighted = false } = data;
  const colors = NODE_COLORS[nodeType] || DEFAULT_COLOR;

  const nodeStyle = {
    background: colors.bg,
    border: `2px solid ${highlighted ? '#f6c90e' : selected ? '#58a6ff' : colors.border}`,
    borderRadius: '8px',
    padding: '10px 14px',
    minWidth: '140px',
    maxWidth: '200px',
    color: colors.text,
    fontSize: '13px',
    lineHeight: '1.4',
    boxShadow: highlighted
      ? '0 0 16px #f6c90e, 0 0 32px rgba(246,201,14,0.4)'
      : selected
      ? '0 0 0 2px rgba(88,166,255,0.3)'
      : '0 2px 8px rgba(0,0,0,0.4)',
    transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
    cursor: 'pointer',
  };

  return (
    <div style={nodeStyle}>
      <Handle type="target" position={Position.Left} style={{ background: colors.border, border: 'none', width: 8, height: 8 }} />
      <Handle type="target" position={Position.Top} style={{ background: colors.border, border: 'none', width: 8, height: 8 }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: sublabel ? '4px' : 0 }}>
        <span style={{
          display: 'inline-block',
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: colors.border,
          flexShrink: 0,
        }} />
        <span style={{ fontWeight: 600, fontSize: '13px', wordBreak: 'break-word' }}>{label}</span>
      </div>

      {sublabel && (
        <div style={{ fontSize: '11px', opacity: 0.75, paddingLeft: '14px', wordBreak: 'break-word' }}>
          {sublabel}
        </div>
      )}

      {badges.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px', marginTop: '6px', paddingLeft: '14px' }}>
          {badges.map((badge, i) => (
            <span key={i} style={{
              background: 'rgba(255,255,255,0.12)',
              borderRadius: '4px',
              padding: '1px 5px',
              fontSize: '10px',
              fontWeight: 500,
            }}>
              {badge}
            </span>
          ))}
        </div>
      )}

      <Handle type="source" position={Position.Right} style={{ background: colors.border, border: 'none', width: 8, height: 8 }} />
      <Handle type="source" position={Position.Bottom} style={{ background: colors.border, border: 'none', width: 8, height: 8 }} />
    </div>
  );
}
