import React, { useState } from 'react';
import ResumeUpload from './Components/ResumeUpload';
import TemplateGallery from './Components/TemplateGallery';
import PortfolioResult from './Components/PortfolioResult';

function App() {
  const [step, setStep] = useState('upload');
  const [resumeData, setResumeData] = useState(null);
  const [template, setTemplate] = useState(null);

  const handleDataExtracted = (data) => {
    setResumeData(data);
    setStep('gallery');
  };

  const handleTemplatePicked = (selectedTemplate) => {
    setTemplate(selectedTemplate);
    setStep('preview');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', color: '#fff' }}>
      {step === 'upload' && <ResumeUpload onDataExtracted={handleDataExtracted} />}
      {step === 'gallery' && <TemplateGallery onTemplatePicked={handleTemplatePicked} />}
      {step === 'preview' && <PortfolioResult resumeData={resumeData} template={template} />}
    </div>
  );
}

export default App;