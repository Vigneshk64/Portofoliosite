import React, { useState } from 'react';
import extractResumeData from '../utils/extractResume';

function ResumeUpload({ onDataExtracted }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    setError(null);

    try {
      // Convert PDF to base64
const data = await extractResumeData(file);
      onDataExtracted(data);
    } catch (err) {
      setError('Failed to extract resume. Try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      gap: '24px'
    }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
        Portfolio<span style={{ color: '#6366f1' }}>AI</span>
      </h1>
      <p style={{ color: '#888', fontSize: '1.1rem' }}>
        Upload your resume → Get a portfolio instantly
      </p>

      <label style={{
        border: '2px dashed #6366f1',
        borderRadius: '16px',
        padding: '48px 64px',
        cursor: 'pointer',
        textAlign: 'center',
        transition: 'all 0.2s'
      }}>
        <input
          type="file"
          accept=".pdf"
          onChange={handleFileUpload}
          style={{ display: 'none' }}
        />
        {loading ? (
          <p style={{ color: '#6366f1', fontSize: '1.1rem' }}>
            ⏳ AI is reading your resume...
          </p>
        ) : (
          <>
            <p style={{ fontSize: '2rem' }}>📄</p>
            <p style={{ color: '#fff', marginTop: '8px' }}>
              Click to upload PDF
            </p>
            <p style={{ color: '#555', fontSize: '0.85rem', marginTop: '4px' }}>
              Only .pdf files
            </p>
          </>
        )}
      </label>

      {error && (
        <p style={{ color: '#ef4444' }}>{error}</p>
      )}
    </div>
  );
}

export default ResumeUpload;