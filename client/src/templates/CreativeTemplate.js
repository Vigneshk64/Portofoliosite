const CreativeTemplate = (data, options = {}) => {
  const accent = options.accent || '#f59e0b';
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
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Inter:wght@300;400;500&display=swap" rel="stylesheet">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { background: #0f0f0f; color: #fff; font-family: 'Inter', sans-serif; line-height: 1.6; overflow-x: hidden; }
  a { color: ${accent}; text-decoration: none; }

  nav { padding: 20px 60px; display: flex; justify-content: space-between; align-items: center; position: fixed; top: 0; width: 100%; z-index: 100; background: rgba(15,15,15,0.85); backdrop-filter: blur(12px); }
  nav .logo { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.3rem; color: #fff; }
  nav .links { display: flex; gap: 28px; }
  nav .links a { color: #666; font-size: 0.88rem; transition: color 0.2s; }
  nav .links a:hover { color: #fff; }

  .hero { min-height: 100vh; display: flex; align-items: center; padding: 120px 60px 80px; position: relative; overflow: hidden; }
  .hero::before { content: ''; position: absolute; top: -200px; right: -200px; width: 600px; height: 600px; background: radial-gradient(circle, ${accent}22 0%, transparent 70%); pointer-events: none; }
  .hero::after { content: ''; position: absolute; bottom: -100px; left: -100px; width: 400px; height: 400px; background: radial-gradient(circle, #6366f122 0%, transparent 70%); pointer-events: none; }
  .hero-inner { max-width: 1000px; margin: 0 auto; width: 100%; }
  .hero-number { font-family: 'Syne', sans-serif; font-size: 8rem; font-weight: 800; color: #ffffff08; position: absolute; top: 80px; right: 60px; line-height: 1; }
  .hero-tag { display: inline-block; background: ${accent}22; color: ${accent}; padding: 6px 16px; border-radius: 20px; font-size: 0.8rem; font-weight: 600; letter-spacing: 1px; margin-bottom: 24px; }
  .hero h1 { font-family: 'Syne', sans-serif; font-size: 5rem; font-weight: 800; line-height: 1.05; margin-bottom: 24px; }
  .hero h1 .name { color: ${accent}; display: block; }
  .hero p { color: #888; font-size: 1.05rem; max-width: 520px; margin-bottom: 40px; }
  .hero-cta { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 48px; }
  .btn-main { background: ${accent}; color: #000; padding: 14px 32px; border-radius: 50px; font-weight: 700; font-size: 0.9rem; transition: transform 0.2s; }
  .btn-main:hover { transform: scale(1.05); text-decoration: none; }
  .btn-outline { border: 1px solid #333; color: #fff; padding: 14px 32px; border-radius: 50px; font-weight: 600; font-size: 0.9rem; }
  .hero-contacts { display: flex; gap: 20px; flex-wrap: wrap; }
  .hero-contacts span { color: #555; font-size: 0.88rem; }

  .section-wrap { max-width: 1000px; margin: 0 auto; padding: 80px 60px; }
  .section-header { display: flex; align-items: center; gap: 16px; margin-bottom: 48px; }
  .section-num { font-family: 'Syne', sans-serif; font-size: 0.8rem; color: ${accent}; font-weight: 700; }
  .section-title { font-family: 'Syne', sans-serif; font-size: 2rem; font-weight: 800; color: #fff; }
  .section-line { flex: 1; height: 1px; background: #1a1a1a; }

  .skills-grid { display: flex; flex-wrap: wrap; gap: 12px; }
  .skill-tag { padding: 10px 20px; border-radius: 50px; font-size: 0.85rem; font-weight: 500; background: #1a1a1a; color: #ccc; border: 1px solid #2a2a2a; transition: all 0.2s; cursor: default; }
  .skill-tag:hover { background: ${accent}22; border-color: ${accent}; color: ${accent}; }

  .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px; }
  .project-card { background: #111; border-radius: 20px; padding: 32px; border: 1px solid #1a1a1a; transition: all 0.3s; position: relative; overflow: hidden; }
  .project-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, ${accent}, #6366f1); }
  .project-card:hover { transform: translateY(-6px); border-color: #2a2a2a; }
  .project-card h3 { font-family: 'Syne', sans-serif; font-size: 1.15rem; font-weight: 700; color: #fff; margin-bottom: 12px; }
  .project-card p { color: #666; font-size: 0.88rem; line-height: 1.7; margin-bottom: 20px; }
  .tech-stack { display: flex; flex-wrap: wrap; gap: 8px; }
  .tech-tag { background: #1a1a1a; color: ${accent}; padding: 4px 12px; border-radius: 6px; font-size: 0.75rem; font-weight: 600; }

  .exp-item { background: #111; border-radius: 16px; padding: 28px 32px; margin-bottom: 16px; border: 1px solid #1a1a1a; display: grid; grid-template-columns: 1fr auto; gap: 16px; }
  .exp-role { font-family: 'Syne', sans-serif; font-size: 1.05rem; font-weight: 700; color: #fff; margin-bottom: 4px; }
  .exp-company { color: ${accent}; font-size: 0.88rem; margin-bottom: 12px; }
  .exp-desc { color: #666; font-size: 0.88rem; line-height: 1.7; grid-column: 1 / -1; }
  .exp-duration { color: #444; font-size: 0.82rem; white-space: nowrap; }

  .edu-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
  .edu-card { background: #111; border-radius: 16px; padding: 28px; border: 1px solid #1a1a1a; }
  .edu-card h3 { font-family: 'Syne', sans-serif; font-size: 1rem; font-weight: 700; color: #fff; margin-bottom: 8px; }
  .edu-card p { color: #666; font-size: 0.85rem; margin-bottom: 12px; }
  .edu-year-badge { display: inline-block; background: ${accent}22; color: ${accent}; padding: 4px 12px; border-radius: 20px; font-size: 0.78rem; font-weight: 600; }

  footer { text-align: center; padding: 48px 60px; color: #333; font-size: 0.82rem; border-top: 1px solid #111; }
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
  <div class="hero-number">01</div>
  <div class="hero-inner">
    <div class="hero-tag">✦ Open to work</div>
    <h1>
      Hello, I'm
      <span class="name">${data.name || 'Your Name'}</span>
    </h1>
    <p>${data.summary || ''}</p>
    <div class="hero-cta">
      ${data.links?.github ? `<a href="${data.links.github}" class="btn-main">View GitHub</a>` : ''}
      ${data.links?.linkedin ? `<a href="${data.links.linkedin}" class="btn-outline">LinkedIn</a>` : ''}
    </div>
    <div class="hero-contacts">
      ${data.email ? `<span>📧 ${data.email}</span>` : ''}
      ${data.phone ? `<span>📱 ${data.phone}</span>` : ''}
      ${data.location ? `<span>📍 ${data.location}</span>` : ''}
    </div>
  </div>
</div>

${showSkills && data.skills?.length > 0 ? `
<div class="section-wrap" id="skills">
  <div class="section-header">
    <span class="section-num">02</span>
    <h2 class="section-title">Skills</h2>
    <div class="section-line"></div>
  </div>
  <div class="skills-grid">
    ${data.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
  </div>
</div>` : ''}

${showProjects && data.projects?.length > 0 ? `
<div class="section-wrap" id="projects">
  <div class="section-header">
    <span class="section-num">03</span>
    <h2 class="section-title">Projects</h2>
    <div class="section-line"></div>
  </div>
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
</div>` : ''}

${showExperience && data.experience?.length > 0 && data.experience[0].company ? `
<div class="section-wrap" id="experience">
  <div class="section-header">
    <span class="section-num">04</span>
    <h2 class="section-title">Experience</h2>
    <div class="section-line"></div>
  </div>
  ${data.experience.map(e => `
  <div class="exp-item">
    <div>
      <div class="exp-role">${e.role}</div>
      <div class="exp-company">${e.company}</div>
    </div>
    <div class="exp-duration">${e.duration}</div>
    <div class="exp-desc">${e.description}</div>
  </div>`).join('')}
</div>` : ''}

${showEducation && data.education?.length > 0 ? `
<div class="section-wrap" id="education">
  <div class="section-header">
    <span class="section-num">05</span>
    <h2 class="section-title">Education</h2>
    <div class="section-line"></div>
  </div>
  <div class="edu-grid">
    ${data.education.map(e => `
    <div class="edu-card">
      <h3>${e.degree}</h3>
      <p>${e.institution}</p>
      <span class="edu-year-badge">${e.year}</span>
    </div>`).join('')}
  </div>
</div>` : ''}

<footer>Built with PortfolioAI ✨</footer>

</body>
</html>`;
};

export default CreativeTemplate;