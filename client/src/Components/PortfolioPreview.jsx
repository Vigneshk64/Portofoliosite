import React from 'react';
import Minimal from '../templates/Minimal';
import Dark from '../templates/Dark';
import Creative from '../templates/Creative';

function PortfolioPreview({ data, template }) {
  if (template === 'minimal') return <Minimal data={data} />;
  if (template === 'dark') return <Dark data={data} />;
  if (template === 'creative') return <Creative data={data} />;
}

export default PortfolioPreview;