import React from 'react';

function TemplateSwitcher({ current, onChange }) {
  const templates = ['minimal', 'dark', 'creative'];

  return (
    <div style={{ display: 'flex', gap: '12px', padding: '16px', justifyContent: 'center' }}>
      {templates.map((t) => (
        <button
          key={t}
          onClick={() => onChange(t)}
          style={{
            padding: '8px 20px',
            borderRadius: '8px',
            border: 'none',
            cursor: 'pointer',
            background: current === t ? '#6366f1' : '#1e1e1e',
            color: '#fff',
            fontWeight: current === t ? 'bold' : 'normal'
          }}
        >
          {t.charAt(0).toUpperCase() + t.slice(1)}
        </button>
      ))}
    </div>
  );
}

export default TemplateSwitcher;