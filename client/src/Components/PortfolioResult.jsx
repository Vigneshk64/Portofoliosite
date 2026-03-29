import React, { useState, useEffect } from 'react';
import DarkTemplate from '../templates/DarkTemplate';
import MinimalTemplate from '../templates/MinimalTemplate';
import CreativeTemplate from '../templates/CreativeTemplate';
import GlassTemplate from '../templates/GlassTemplate';
import TerminalTemplate from '../templates/TerminalTemplate';

const templateMap = {
  dark: DarkTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  glass: GlassTemplate,
  terminal: TerminalTemplate,
};

const accentOptions = [
  { label: 'Purple', value: '#6366f1' },
  { label: 'Blue', value: '#2563eb' },
  { label: 'Green', value: '#10b981' },
  { label: 'Orange', value: '#f59e0b' },
  { label: 'Pink', value: '#ec4899' },
  { label: 'Red', value: '#ef4444' },
];

function PortfolioResult({ resumeData, template }) {
  const [accent, setAccent] = useState('#6366f1');
  const [showSkills, setShowSkills] = useState(true);
  const [showProjects, setShowProjects] = useState(true);
  const [showExperience, setShowExperience] = useState(true);
  const [showEducation, setShowEducation] = useState(true);
  const [htmlCode, setHtmlCode] = useState('');

  useEffect(() => {
    const fn = templateMap[template];
    if (fn) {
      const html = fn(resumeData, {
        accent,
        showSkills,
        showProjects,
        showExperience,
        showEducation,
      });
      setHtmlCode(html);
    }
  }, [template, accent, showSkills, showProjects, showExperience, showEducation]);

  const handleDownload = () => {
    const blob = new Blob([htmlCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resumeData.name?.replace(' ', '_') || 'portfolio'}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleStyle = (active) => ({
    padding: '7px 14px',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '0.82rem',
    fontWeight: '600',
    background: active ? '#6366f1' : '#1a1a1a',
    color: active ? '#fff' : '#555',
    transition: 'all 0.2s'
  });

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>

      {/* Sidebar */}
      <div style={{
        width: '260px',
        minWidth: '260px',
        background: '#0d0d0d',
        borderRight: '1px solid #1a1a1a',
        display: 'flex',
        flexDirection: 'column',
        padding: '20px',
        gap: '24px',
        overflowY: 'auto'
      }}>
        {/* Logo */}
        <div style={{ fontWeight: '800', fontSize: '1.1rem', color: '#fff' }}>
          Portfolio<span style={{ color: '#6366f1' }}>AI</span>
        </div>

        {/* Accent color */}
        <div>
          <p style={{ color: '#555', fontSize: '0.75rem', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '12px' }}>Accent Color</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {accentOptions.map((a) => (
              <div
                key={a.value}
                onClick={() => setAccent(a.value)}
                title={a.label}
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: a.value,
                  cursor: 'pointer',
                  border: accent === a.value ? '3px solid #fff' : '3px solid transparent',
                  transition: 'all 0.2s'
                }}
              />
            ))}
          </div>
        </div>

        {/* Sections toggle */}
        <div>
          <p style={{ color: '#555', fontSize: '0.75rem', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '12px' }}>Sections</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button onClick={() => setShowSkills(!showSkills)} style={toggleStyle(showSkills)}>
              {showSkills ? '✓' : '✗'} Skills
            </button>
            <button onClick={() => setShowProjects(!showProjects)} style={toggleStyle(showProjects)}>
              {showProjects ? '✓' : '✗'} Projects
            </button>
            <button onClick={() => setShowExperience(!showExperience)} style={toggleStyle(showExperience)}>
              {showExperience ? '✓' : '✗'} Experience
            </button>
            <button onClick={() => setShowEducation(!showEducation)} style={toggleStyle(showEducation)}>
              {showEducation ? '✓' : '✗'} Education
            </button>
          </div>
        </div>

        {/* Download */}
        <button
          onClick={handleDownload}
          style={{
            background: '#6366f1',
            color: '#fff',
            border: 'none',
            padding: '12px',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: '700',
            fontSize: '0.9rem',
            marginTop: 'auto'
          }}
        >
          ⬇ Download HTML
        </button>
      </div>

      {/* Preview */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <iframe
          srcDoc={htmlCode}
          style={{ width: '100%', height: '100%', border: 'none' }}
          title="Portfolio Preview"
          sandbox="allow-scripts"
        />
      </div>
    </div>
  );
}

export default PortfolioResult;