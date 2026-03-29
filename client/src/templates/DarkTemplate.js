const DarkTemplate = (data, options = {}) => {
  const accent = options.accent || '#6366f1';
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
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&display=swap" rel="stylesheet">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { background: #0a0a0a; color: #e0e0e0; font-family: 'Inter', sans-serif; line-height: 1.6; }
  a { color: ${accent}; text-decoration: none; }
  a:hover { text-decoration: underline; }

  /* NAV */
  nav { position: fixed; top: 0; width: 100%; background: rgba(10,10,10,0.9); backdrop-filter: blur(10px); padding: 16px 60px; display: flex; justify-content: space-between; align-items: center; z-index: 100; border-bottom: 1px solid #1a1a1a; }
  nav .logo { font-weight: 800; font-size: 1.2rem; color: #fff; }
  nav .links { display: flex; gap: 24px; }
  nav .links a { color: #888; font-size: 0.9rem; }
  nav .links a:hover { color: #fff; text-decoration: none; }

  /* HERO */
  .hero { min-height: 100vh; display: flex; align-items: center; padding: 100px 60px 60px; max-width: 1100px; margin: 0 auto; }
  .hero-content { max-width: 700px; }
  .hero-tag { color: ${accent}; font-size: 0.9rem; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 16px; }
  .hero h1 { font-size: 4rem; font-weight: 800; color: #fff; line-height: 1.1; margin-bottom: 24px; }
  .hero h1 span { color: ${accent}; }
  .hero p { color: #888; font-size: 1.1rem; max-width: 560px; margin-bottom: 32px; }
  .hero-links { display: flex; gap: 16px; flex-wrap: wrap; }
  .hero-links a { padding: 10px 24px; border-radius: 8px; font-weight: 600; font-size: 0.9rem; }
  .btn-primary { background: ${accent}; color: #fff; }
  .btn-secondary { border: 1px solid #333; color: #fff; }
  .contact-info { display: flex; gap: 24px; flex-wrap: wrap; margin-top: 24px; }
  .contact-info span { color: #666; font-size: 0.9rem; }

  /* SECTIONS */
  section { padding: 80px 60px; max-width: 1100px; margin: 0 auto; }
  .section-title { font-size: 0.8rem; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; color: ${accent}; margin-bottom: 40px; }

  /* SKILLS */
  .skills-grid { display: flex; flex-wrap: wrap; gap: 12px; }
  .skill-tag { background: #111; border: 1px solid #222; color: #ccc; padding: 8px 18px; border-radius: 24px; font-size: 0.85rem; transition: all 0.2s; }
  .skill-tag:hover { border-color: ${accent}; color: ${accent}; }

  /* PROJECTS */
  .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 24px; }
  .project-card { background: #111; border: 1px solid #1a1a1a; border-radius: 16px; padding: 28px; transition: all 0.2s; border-top: 3px solid ${accent}; }
  .project-card:hover { border-color: ${accent}; transform: translateY(-4px); }
  .project-card h3 { color: #fff; font-size: 1.1rem; margin-bottom: 12px; }
  .project-card p { color: #777; font-size: 0.9rem; margin-bottom: 16px; line-height: 1.7; }
  .tech-stack { display: flex; flex-wrap: wrap; gap: 8px; }
  .tech-tag { background: #1a1a1a; color: ${accent}; padding: 4px 10px; border-radius: 4px; font-size: 0.75rem; font-weight: 600; }

  /* EXPERIENCE */
  .exp-item { padding: 28px; background: #111; border-radius: 12px; margin-bottom: 16px; border-left: 3px solid ${accent}; }
  .exp-item h3 { color: #fff; font-size: 1.05rem; margin-bottom: 4px; }
  .exp-company { color: ${accent}; font-size: 0.9rem; margin-bottom: 4px; }
  .exp-duration { color: #555; font-size: 0.85rem; margin-bottom: 12px; }
  .exp-item p { color: #777; font-size: 0.9rem; line-height: 1.7; }

  /* EDUCATION */
  .edu-item { padding: 24px 28px; background: #111; border-radius: 12px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center; }
  .edu-item h3 { color: #fff; font-size: 1rem; margin-bottom: 4px; }
  .edu-item p { color: #666; font-size: 0.88rem; }
  .edu-year { color: ${accent}; font-weight: 700; font-size: 0.9rem; }

  /* FOOTER */
  footer { text-align: center; padding: 40px; color: #333; font-size: 0.85rem; border-top: 1px solid #111; }

  /* DIVIDER */
  .divider { border: none; border-top: 1px solid #1a1a1a; margin: 0 60px; }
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
  <div class="hero-content">
    <div class="hero-tag">Portfolio</div>
    <h1>Hi, I'm <span>${data.name || 'Your Name'}</span></h1>
    <p>${data.summary || ''}</p>
    <div class="hero-links">
      ${data.links?.github ? `<a href="${data.links.github}" class="btn-primary">GitHub</a>` : ''}
      ${data.links?.linkedin ? `<a href="${data.links.linkedin}" class="btn-secondary">LinkedIn</a>` : ''}
    </div>
    <div class="contact-info">
      ${data.email ? `<span>📧 ${data.email}</span>` : ''}
      ${data.phone ? `<span>📱 ${data.phone}</span>` : ''}
      ${data.location ? `<span>📍 ${data.location}</span>` : ''}
    </div>
  </div>
</div>

<hr class="divider">

${showSkills && data.skills?.length > 0 ? `
<section id="skills">
  <div class="section-title">Skills</div>
  <div class="skills-grid">
    ${data.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
  </div>
</section>
<hr class="divider">
` : ''}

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
</section>
<hr class="divider">
` : ''}

${showExperience && data.experience?.length > 0 && data.experience[0].company ? `
<section id="experience">
  <div class="section-title">Experience</div>
  ${data.experience.map(e => `
  <div class="exp-item">
    <h3>${e.role}</h3>
    <div class="exp-company">${e.company}</div>
    <div class="exp-duration">${e.duration}</div>
    <p>${e.description}</p>
  </div>`).join('')}
</section>
<hr class="divider">
` : ''}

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
</section>
` : ''}

<footer>Built with PortfolioAI ✨</footer>

</body>
</html>`;
};

export default DarkTemplate;