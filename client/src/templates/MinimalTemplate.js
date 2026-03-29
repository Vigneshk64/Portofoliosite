const MinimalTemplate = (data, options = {}) => {
  const accent = options.accent || '#2563eb';
  const showSkills = options.showSkills !== false;
  const showProjects = options.showProjects !== false;
  const showExperience = options.showExperience !== false;
  const showEducation = options.showEducation !== false;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${data.name} | Portfolio</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { background: #ffffff; color: #1a1a1a; font-family: 'Inter', sans-serif; line-height: 1.6; }
  a { color: ${accent}; text-decoration: none; }

  nav { padding: 24px 80px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #f0f0f0; position: sticky; top: 0; background: #fff; z-index: 100; }
  nav .logo { font-weight: 700; font-size: 1rem; color: #1a1a1a; }
  nav .links { display: flex; gap: 32px; }
  nav .links a { color: #888; font-size: 0.88rem; font-weight: 500; }
  nav .links a:hover { color: #1a1a1a; }

  .hero { padding: 100px 80px 80px; max-width: 1000px; margin: 0 auto; border-bottom: 1px solid #f0f0f0; }
  .hero-tag { color: ${accent}; font-size: 0.8rem; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 20px; }
  .hero h1 { font-size: 3.5rem; font-weight: 700; color: #1a1a1a; line-height: 1.15; margin-bottom: 20px; }
  .hero h1 span { color: ${accent}; }
  .hero p { color: #666; font-size: 1.05rem; max-width: 580px; margin-bottom: 32px; }
  .hero-links { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 32px; }
  .btn-primary { background: ${accent}; color: #fff; padding: 10px 24px; border-radius: 6px; font-weight: 600; font-size: 0.88rem; }
  .btn-secondary { border: 1px solid #ddd; color: #1a1a1a; padding: 10px 24px; border-radius: 6px; font-weight: 600; font-size: 0.88rem; }
  .contact-row { display: flex; gap: 24px; flex-wrap: wrap; }
  .contact-row span { color: #999; font-size: 0.88rem; }

  section { padding: 64px 80px; max-width: 1000px; margin: 0 auto; border-bottom: 1px solid #f0f0f0; }
  .section-title { font-size: 0.75rem; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; color: #bbb; margin-bottom: 36px; }

  .skills-grid { display: flex; flex-wrap: wrap; gap: 10px; }
  .skill-tag { background: #f8f8f8; border: 1px solid #eee; color: #444; padding: 7px 16px; border-radius: 20px; font-size: 0.85rem; }

  .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 24px; }
  .project-card { border: 1px solid #eee; border-radius: 12px; padding: 24px; transition: all 0.2s; }
  .project-card:hover { border-color: ${accent}; box-shadow: 0 4px 20px rgba(0,0,0,0.06); }
  .project-card h3 { color: #1a1a1a; font-size: 1rem; font-weight: 600; margin-bottom: 10px; }
  .project-card p { color: #777; font-size: 0.88rem; margin-bottom: 16px; line-height: 1.7; }
  .tech-stack { display: flex; flex-wrap: wrap; gap: 6px; }
  .tech-tag { background: #f0f4ff; color: ${accent}; padding: 3px 10px; border-radius: 4px; font-size: 0.75rem; font-weight: 600; }

  .exp-item { margin-bottom: 32px; padding-bottom: 32px; border-bottom: 1px solid #f5f5f5; }
  .exp-item:last-child { border-bottom: none; }
  .exp-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px; }
  .exp-item h3 { color: #1a1a1a; font-size: 1rem; font-weight: 600; }
  .exp-company { color: ${accent}; font-size: 0.88rem; font-weight: 500; margin-bottom: 8px; }
  .exp-duration { color: #aaa; font-size: 0.82rem; }
  .exp-item p { color: #666; font-size: 0.88rem; line-height: 1.7; margin-top: 8px; }

  .edu-item { display: flex; justify-content: space-between; align-items: center; padding: 20px 0; border-bottom: 1px solid #f5f5f5; }
  .edu-item:last-child { border-bottom: none; }
  .edu-item h3 { color: #1a1a1a; font-size: 0.95rem; font-weight: 600; margin-bottom: 4px; }
  .edu-item p { color: #888; font-size: 0.85rem; }
  .edu-year { color: ${accent}; font-weight: 600; font-size: 0.88rem; white-space: nowrap; }

  footer { text-align: center; padding: 40px; color: #ccc; font-size: 0.82rem; }
</style>
</head>
<body>

<nav>
  <div class="logo">${data.name?.split(' ')[0] || 'Portfolio'}</div>
  <div class="links">
    ${showSkills ? '<a href="#skills">Skills</a>' : ''}
    ${showProjects ? '<a href="#projects">Projects</a>' : ''}
    ${showExperience ? '<a href="#experience">Experience</a>' : ''}
    ${showEducation ? '<a href="#education">Education</a>' : ''}
  </div>
</nav>

<div class="hero">
  <div class="hero-tag">Available for opportunities</div>
  <h1>Hi, I'm <span>${data.name || 'Your Name'}</span></h1>
  <p>${data.summary || ''}</p>
  <div class="hero-links">
    ${data.links?.github ? `<a href="${data.links.github}" class="btn-primary">GitHub</a>` : ''}
    ${data.links?.linkedin ? `<a href="${data.links.linkedin}" class="btn-secondary">LinkedIn</a>` : ''}
  </div>
  <div class="contact-row">
    ${data.email ? `<span>📧 ${data.email}</span>` : ''}
    ${data.phone ? `<span>📱 ${data.phone}</span>` : ''}
    ${data.location ? `<span>📍 ${data.location}</span>` : ''}
  </div>
</div>

${showSkills && data.skills?.length > 0 ? `
<section id="skills">
  <div class="section-title">Skills</div>
  <div class="skills-grid">
    ${data.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
  </div>
</section>` : ''}

${showProjects && data.projects?.length > 0 ? `
<section id="projects">
  <div class="section-title">Projects</div>
  <div class="projects-grid">
    ${data.projects.map(p => `
    <div class="project-card">
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <div class="tech-stack">
        ${p.tech?.map(t => `<span class="tech-tag">${t}</span>`).join('') || ''}
      </div>
    </div>`).join('')}
  </div>
</section>` : ''}

${showExperience && data.experience?.length > 0 && data.experience[0].company ? `
<section id="experience">
  <div class="section-title">Experience</div>
  ${data.experience.map(e => `
  <div class="exp-item">
    <div class="exp-header">
      <div>
        <h3>${e.role}</h3>
        <div class="exp-company">${e.company}</div>
      </div>
      <div class="exp-duration">${e.duration}</div>
    </div>
    <p>${e.description}</p>
  </div>`).join('')}
</section>` : ''}

${showEducation && data.education?.length > 0 ? `
<section id="education">
  <div class="section-title">Education</div>
  ${data.education.map(e => `
  <div class="edu-item">
    <div>
      <h3>${e.degree}</h3>
      <p>${e.institution}</p>
    </div>
    <div class="edu-year">${e.year}</div>
  </div>`).join('')}
</section>` : ''}

<footer>Built with PortfolioAI ✨</footer>

</body>
</html>`;
};

export default MinimalTemplate;