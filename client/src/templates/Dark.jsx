import React from 'react';

function Dark({ data }) {
  return (
    <div style={{
      background: '#0d0d0d',
      minHeight: '100vh',
      color: '#e0e0e0',
      fontFamily: "'Segoe UI', sans-serif",
      padding: '60px 80px',
      maxWidth: '960px',
      margin: '0 auto'
    }}>

      {/* Header */}
      <div style={{
        borderLeft: '4px solid #6366f1',
        paddingLeft: '24px',
        marginBottom: '48px'
      }}>
        <h1 style={{
          fontSize: '3rem',
          fontWeight: '800',
          color: '#ffffff',
          margin: 0,
          letterSpacing: '2px',
          textTransform: 'uppercase'
        }}>{data.name}</h1>
        <div style={{
          display: 'flex',
          gap: '16px',
          marginTop: '12px',
          flexWrap: 'wrap',
          color: '#888'
        }}>
          {data.email && <span>📧 {data.email}</span>}
          {data.phone && <span>📱 {data.phone}</span>}
          {data.location && <span>📍 {data.location}</span>}
          {data.links?.github && <a href={data.links.github} style={{ color: '#6366f1' }}>GitHub</a>}
          {data.links?.linkedin && <a href={data.links.linkedin} style={{ color: '#6366f1' }}>LinkedIn</a>}
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <div style={{ marginBottom: '48px' }}>
          <p style={{
            color: '#aaa',
            lineHeight: '1.8',
            fontSize: '1rem',
            borderTop: '1px solid #222',
            paddingTop: '24px'
          }}>{data.summary}</p>
        </div>
      )}

      {/* Skills */}
      {data.skills?.length > 0 && (
        <div style={{ marginBottom: '48px' }}>
          <h2 style={{
            color: '#6366f1',
            fontSize: '0.85rem',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginBottom: '16px'
          }}>Skills</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {data.skills.map((skill, i) => (
              <span key={i} style={{
                background: '#1a1a2e',
                border: '1px solid #6366f1',
                color: '#a5b4fc',
                padding: '6px 14px',
                borderRadius: '20px',
                fontSize: '0.85rem'
              }}>{skill}</span>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {data.projects?.length > 0 && (
        <div style={{ marginBottom: '48px' }}>
          <h2 style={{
            color: '#6366f1',
            fontSize: '0.85rem',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginBottom: '24px'
          }}>Projects</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {data.projects.map((p, i) => (
              <div key={i} style={{
                background: '#111',
                border: '1px solid #222',
                borderRadius: '12px',
                padding: '24px',
                borderLeft: '3px solid #6366f1'
              }}>
                <h3 style={{ color: '#fff', margin: '0 0 8px 0' }}>{p.name}</h3>
                <p style={{ color: '#999', margin: '0 0 12px 0', lineHeight: '1.6' }}>{p.description}</p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {p.tech?.map((t, j) => (
                    <span key={j} style={{
                      background: '#1e1e1e',
                      color: '#6366f1',
                      padding: '3px 10px',
                      borderRadius: '4px',
                      fontSize: '0.78rem'
                    }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {data.experience?.length > 0 && data.experience[0].company && (
        <div style={{ marginBottom: '48px' }}>
          <h2 style={{
            color: '#6366f1',
            fontSize: '0.85rem',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginBottom: '24px'
          }}>Experience</h2>
          {data.experience.map((e, i) => (
            <div key={i} style={{ marginBottom: '24px', paddingLeft: '16px', borderLeft: '2px solid #333' }}>
              <h3 style={{ color: '#fff', margin: '0 0 4px 0' }}>{e.role}</h3>
              <p style={{ color: '#6366f1', margin: '0 0 4px 0', fontSize: '0.9rem' }}>{e.company}</p>
              <p style={{ color: '#666', margin: '0 0 8px 0', fontSize: '0.85rem' }}>{e.duration}</p>
              <p style={{ color: '#999', lineHeight: '1.6' }}>{e.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {data.education?.length > 0 && (
        <div style={{ marginBottom: '48px' }}>
          <h2 style={{
            color: '#6366f1',
            fontSize: '0.85rem',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginBottom: '24px'
          }}>Education</h2>
          {data.education.map((e, i) => (
            <div key={i} style={{ marginBottom: '16px' }}>
              <h3 style={{ color: '#fff', margin: '0 0 4px 0' }}>{e.degree}</h3>
              <p style={{ color: '#888', margin: 0 }}>{e.institution} — {e.year}</p>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default Dark;