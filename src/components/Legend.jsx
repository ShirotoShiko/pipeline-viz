import { NODE_COLORS } from '../constants/colors';

const TYPE_LABELS = {
  source:   'データソース',
  etl:      'ETL処理',
  table:    'テーブル',
  marginal: 'マージナル',
  hub:      'ハブ',
  process:  'プロセス',
  service:  'サービス',
  api:      'API',
  new_api:  '新規API',
  output:   '出力',
};

export default function Legend({ visibleTypes = [] }) {
  const types = visibleTypes.length > 0 ? visibleTypes : Object.keys(NODE_COLORS);

  return (
    <div style={{
      position: 'absolute',
      bottom: '16px',
      left: '16px',
      background: 'rgba(22,27,34,0.92)',
      border: '1px solid #30363d',
      borderRadius: '10px',
      padding: '12px 14px',
      zIndex: 10,
      backdropFilter: 'blur(8px)',
      minWidth: '140px',
    }}>
      <div style={{ fontSize: '11px', fontWeight: 700, color: '#8b949e', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        凡例
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        {types.map((type) => {
          const colors = NODE_COLORS[type];
          if (!colors) return null;
          return (
            <div key={type} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '14px',
                height: '14px',
                borderRadius: '3px',
                background: colors.bg,
                border: `2px solid ${colors.border}`,
                flexShrink: 0,
              }} />
              <span style={{ fontSize: '12px', color: '#c9d1d9' }}>
                {TYPE_LABELS[type] || type}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
