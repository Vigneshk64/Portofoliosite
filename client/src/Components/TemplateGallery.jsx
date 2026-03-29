import React from 'react';
import DarkTemplate from '../templates/DarkTemplate';
import MinimalTemplate from '../templates/MinimalTemplate';
import CreativeTemplate from '../templates/CreativeTemplate';
import GlassTemplate from '../templates/GlassTemplate';
import TerminalTemplate from '../templates/TerminalTemplate';

const templates = [
  { id: 'dark', label: 'Dark', emoji: '🌑', fn: DarkTemplate },
  { id: 'minimal', label: 'Minimal', emoji: '🖤', fn: MinimalTemplate },
  { id: 'creative', label: 'Creative', emoji: '🌈', fn: CreativeTemplate },
  { id: 'glass', label: 'Glass', emoji: '🔵', fn: GlassTemplate },
  { id: 'terminal', label: 'Terminal', emoji: '💻', fn: TerminalTemplate },
];

// Dummy data for preview
const previewData = {
  name: 'Alex Johnson',
  email: 'alex@email.com',
  phone: '+1 234 567 890',
  location: 'San Francisco, CA',
  summary: 'Full stack developer passionate about building great products.',
  skills: ['React', 'Node.js', 'Python', 'MongoDB', 'TypeScript'],
  projects: [
    { name: 'Portfolio AI', description: 'AI powered portfolio generator.', tech: ['React', 'Groq'] },
    { name: 'E-Commerce App', description: 'Full stack shopping platform.', tech: ['MERN', 'Stripe'] },
  ],
  experience: [
    { role: 'Frontend Developer', company: 'Tech Corp', duration: '2023 - Present', description: 'Built responsive web apps.' }
  ],
  education: [
    { degree: 'B.Tech Computer Science', institution: 'State University', year: '2024' }
  ],
  links: { github: '#', linkedin: '#' }
};

function TemplateGallery({ onTemplatePicked }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      minHeight: '100vh',
      padding: '60px 40px',
      gap: '40px'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: '800', color: '#fff', marginBottom: '12px' }}>
          Choose your <span style={{ color: '#6366f1' }}>template</span>
        </h1>
        <p style={{ color: '#666', fontSize: '1rem' }}>Live previews — pick a style, customize after</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '24px',
        width: '100%',
        maxWidth: '1200px'
      }}>
        {templates.map((t) => (
          <div
            key={t.id}
            onClick={() => onTemplatePicked(t.id)}
            style={{
              background: '#111',
              border: '1px solid #222',
              borderRadius: '16px',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = '#6366f1';
              e.currentTarget.style.transform = 'translateY(-6px)';
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(99,102,241,0.2)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = '#222';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {/* Live iframe preview */}
            <div style={{ height: '220px', overflow: 'hidden', position: 'relative', pointerEvents: 'none' }}>
              <iframe
                srcDoc={t.fn(previewData)}
                style={{
                  width: '200%',
                  height: '200%',
                  border: 'none',
                  transform: 'scale(0.5)',
                  transformOrigin: 'top left',
                  pointerEvents: 'none'
                }}
                title={t.label}
                sandbox="allow-scripts"
              />
            </div>

            {/* Label */}
            <div style={{
              padding: '16px 20px',
              borderTop: '1px solid #1a1a1a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.2rem' }}>{t.emoji}</span>
                <span style={{ color: '#fff', fontWeight: '700', fontSize: '0.95rem' }}>{t.label}</span>
              </div>
              <span style={{
                background: '#6366f1',
                color: '#fff',
                padding: '4px 14px',
                borderRadius: '20px',
                fontSize: '0.75rem',
                fontWeight: '600'
              }}>Select</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TemplateGallery;