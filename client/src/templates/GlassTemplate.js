const GlassTemplate = (data, options = {}) => {
  const accent = options.accent || '#a78bfa';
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
  body { background: #0a0015; color: #e0e0e0; font-family: 'Inter', sans-serif; line-height: 1.6; overflow-x: hidden; }
  a { color: ${accent}; text-decoration: none; }

  .bg-orb1 { position: fixed; top: -200px; left: -200px; width: 600px; height: 600px; background: radial-gradient(circle, #6366f144, transparent 70%); pointer-events: none; z-index: 0; }
  .bg-orb2 { position: fixed; bottom: -200px; right: -200px; width: 700px; height: 700px; background: radial-gradient(circle, #a78bfa33, transparent 70%); pointer-events: none; z-index: 0; }
  .bg-orb3 { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 500px; height: 500px; background: radial-gradient(circle, #06b6d422, transparent 70%); pointer-events: none; z-index: 0; }

  .glass { background: rgba(255,255,255,0.04); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; }

  nav { position: fixed; top: 16px; left: 50%; transform: translateX(-50%); width: calc(100% - 80px); max-width: 900px; padding: 14px 28px; display: flex; justify-content: space-between; align-items: center; z-index: 100; background: rgba(255,255,255,0.05); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.08); border-radius: 50px; }
  nav .logo { font-weight: 700; font-size: 1rem; color: #fff; }
  nav .links { display: flex; gap: 24px; }
  nav .links a { color: #888; font-size: 0.85rem; }
  nav .links a:hover { color: #fff; }

  .hero { min-height: 100vh; display: flex; align-items: center; justify-content: center; text-align: center; padding: 120px 40px 80px; position: relative; z-index: 1; }
  .hero-inner { max-width: 700px; }
  .hero-badge { display: inline-flex; align-items: center; gap: 8px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); padding: 8px 20px; border-radius: 50px; font-size: 0.82rem; color: #aaa; margin-bottom: 32px; }
  .hero-badge span { width: 6px; height: 6px; background: #4ade80; border-radius: 50%; display: inline-block; }
  .hero h1 { font-size: 4rem; font-weight: 700; color: #fff; line-height: 1.1; margin-bottom: 20px; }
  .hero h1 .name { background: linear-gradient(135deg, ${accent}, #06b6d4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
  .hero p { color: #888; font-size: 1rem; max-width: 500px; margin: 0 auto 36px; }
  .hero-cta { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-bottom: 40px; }
  .btn-glass { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12); color: #fff; padding: 12px 28px; border-radius: 50px; font-weight: 600; font-size: 0.88rem; backdrop-filter: blur(8px); transition: all 0.2s; }
  .btn-glass:hover { background: rgba(255,255,255,0.12); text-decoration: none; }
  .btn-accent { background: linear-gradient(135deg, ${accent}, #6366f1); color: #fff; padding: 12px 28px; border-radius: 50px; font-weight: 600; font-size: 0.88rem; border: none; transition: all 0.2s; }
  .btn-accent:hover { opacity: 0.9; text-decoration: none; }
  .hero-contacts { display: flex; gap: 20px; justify-content: center; flex-wrap: wrap; }
  .hero-contacts span { color: #555; font-size: 0.85rem; }

  .section-wrap { max-width: 900px; margin: 0 auto; padding: 80px 40px; position: relative; z-index: 1; }
  .section-title { text-align: center; font-size: 0.78rem; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; color: ${accent}; margin-bottom: 48px; }

  .skills-grid { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
  .skill-tag { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); color: #ccc; padding: 8px 18px; border-radius: 50px; font-size: 0.85rem; transition: all 0.2s; }
  .skill-tag:hover { background: rgba(167,139,250,0.15); border-color: ${accent}; color: ${accent}; }

  .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
  .project-card { background: rgba(255,255,255,0.04); backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; padding: 28px; transition: all 0.3s; }
  .project-card:hover { background: rgba(255,255,255,0.07); transform: translateY(-4px); }
  .project-card h3 { color: #fff; font-size: 1rem; font-weight: 600; margin-bottom: 10px; }
  .project-card p { color: #666; font-size: 0.87rem; line-height: 1.7; margin-bottom: 18px; }
  .tech-stack { display: flex; flex-wrap: wrap; gap: 8px; }
  .tech-tag { background: rgba(167,139,250,0.12); color: ${accent}; padding: 4px 10px; border-radius: 6px; font-size: 0.75rem; font-weight: 600; }

  .exp-item { background: rgba(255,255,255,0.04); backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 28px; margin-bottom: 16px; }
  .exp-role { color: #fff; font-size: 1rem; font-weight: 600; margin-bottom: 4px; }
  .exp-company { color: ${accent}; font-size: 0.88rem; margin-bottom: 4px; }
  .exp-duration { color: #444; font-size: 0.82rem; margin-bottom: 12px; }
  .exp-item p { color: #666; font-size: 0.87rem; line-height: 1.7; }

  .edu-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; }
  .edu-card { background: rgba(255,255,255,0.04); backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 28px; text-align: center; }
  .edu-card h3 { color: #fff; font-size: 0.95rem; font-weight: 600; margin-bottom: 8px; }
  .edu-card p { color: #666; font-size: 0.85rem; margin-bottom: 12px; }
  .edu-year { display: inline-block; background: linear-gradient(135deg, ${accent}22, #6366f122); border: 1px solid ${accent}44; color: ${accent}; padding: 4px 14px; border-radius: 20px; font-size: 0.78rem; font-weight: 600; }

  footer { text-align: center; padding: 48px; color: #333; font-size: 0.82rem; position: relative; z-index: 1; }
</style>
</head>
<body>

<div class="bg-orb1"></div>
<div class="bg-orb2"></div>
<div class="bg-orb3"></div>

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
  <div class="hero-inner">
    <div class="hero-badge"><span></span> Available for opportunities</div>
    <h1>Hi, I'm <span class="name">${data.name || 'Your Name'}</span></h1>
    <p>${data.summary || ''}</p>
    <div class="hero-cta">
      ${data.links?.github ? `<a href="${data.links.github}" class="btn-accent">GitHub</a>` : ''}
      ${data.links?.linkedin ? `<a href="${data.links.linkedin}" class="btn-glass">LinkedIn</a>` : ''}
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
  <div class="section-title">Skills</div>
  <div class="skills-grid">
    ${data.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
  </div>
</div>` : ''}

${showProjects && data.projects?.length > 0 ? `
<div class="section-wrap" id="projects">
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
</div>` : ''}

${showExperience && data.experience?.length > 0 && data.experience[0].company ? `
<div class="section-wrap" id="experience">
  <div class="section-title">Experience</div>
  ${data.experience.map(e => `
  <div class="exp-item">
    <div class="exp-role">${e.role}</div>
    <div class="exp-company">${e.company}</div>
    <div class="exp-duration">${e.duration}</div>
    <p>${e.description}</p>
  </div>`).join('')}
</div>` : ''}

${showEducation && data.education?.length > 0 ? `
<div class="section-wrap" id="education">
  <div class="section-title">Education</div>
  <div class="edu-grid">
    ${data.education.map(e => `
    <div class="edu-card">
      <h3>${e.degree}</h3>
      <p>${e.institution}</p>
      <span class="edu-year">${e.year}</span>
    </div>`).join('')}
  </div>
</div>` : ''}

<footer>Built with PortfolioAI ✨</footer>

</body>
</html>`;
};

export default GlassTemplate;