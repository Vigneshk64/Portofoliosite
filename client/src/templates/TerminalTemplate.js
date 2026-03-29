const TerminalTemplate = (data, options = {}) => {
  const accent = options.accent || '#00ff00';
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
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&display=swap" rel="stylesheet">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { background: #000; color: ${accent}; font-family: 'JetBrains Mono', monospace; line-height: 1.6; }
  a { color: ${accent}; text-decoration: underline; }
  a:hover { color: #fff; }
  ::selection { background: ${accent}; color: #000; }

  .scanline { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px); pointer-events: none; z-index: 999; }

  nav { padding: 16px 40px; border-bottom: 1px solid ${accent}33; display: flex; justify-content: space-between; align-items: center; position: sticky; top: 0; background: #000; z-index: 100; }
  nav .logo { font-weight: 700; font-size: 0.9rem; }
  nav .logo::before { content: '> '; color: ${accent}88; }
  nav .links { display: flex; gap: 24px; }
  nav .links a { color: ${accent}88; font-size: 0.8rem; text-decoration: none; }
  nav .links a::before { content: './'; }
  nav .links a:hover { color: ${accent}; }

  .hero { padding: 60px 40px; max-width: 900px; margin: 0 auto; border-bottom: 1px solid ${accent}22; }
  .prompt-line { color: ${accent}88; font-size: 0.85rem; margin-bottom: 8px; }
  .prompt-line span { color: ${accent}; }
  .hero h1 { font-size: 2.8rem; font-weight: 700; color: #fff; margin: 24px 0 16px; }
  .hero h1 .cursor { display: inline-block; width: 3px; height: 2.8rem; background: ${accent}; animation: blink 1s infinite; vertical-align: bottom; margin-left: 4px; }
  @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
  .hero-summary { color: ${accent}99; font-size: 0.9rem; max-width: 600px; margin-bottom: 32px; line-height: 1.8; }
  .hero-summary::before { content: '// '; color: ${accent}44; }
  .contact-block { margin-bottom: 32px; }
  .contact-line { font-size: 0.85rem; margin-bottom: 6px; }
  .contact-line .key { color: ${accent}66; }
  .contact-line .value { color: #fff; }
  .hero-links { display: flex; gap: 16px; flex-wrap: wrap; }
  .hero-links a { font-size: 0.85rem; color: ${accent}; border: 1px solid ${accent}44; padding: 8px 18px; border-radius: 2px; text-decoration: none; }
  .hero-links a:hover { background: ${accent}; color: #000; }

  .section-wrap { max-width: 900px; margin: 0 auto; padding: 60px 40px; border-bottom: 1px solid ${accent}22; }
  .section-cmd { font-size: 0.85rem; color: ${accent}88; margin-bottom: 8px; }
  .section-cmd::before { content: '$ '; color: ${accent}; }
  .section-title { font-size: 1.4rem; font-weight: 700; color: #fff; margin-bottom: 32px; padding-bottom: 12px; border-bottom: 1px solid ${accent}22; }

  .skills-list { display: flex; flex-wrap: wrap; gap: 10px; }
  .skill-tag { border: 1px solid ${accent}44; color: ${accent}; padding: 6px 14px; font-size: 0.8rem; border-radius: 2px; font-family: 'JetBrains Mono', monospace; }
  .skill-tag::before { content: '#'; color: ${accent}44; margin-right: 4px; }

  .project-card { border: 1px solid ${accent}22; padding: 24px; margin-bottom: 16px; border-radius: 2px; }
  .project-card:hover { border-color: ${accent}66; background: ${accent}05; }
  .project-header { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
  .project-icon { color: ${accent}; }
  .project-card h3 { color: #fff; font-size: 1rem; font-weight: 700; }
  .project-card p { color: ${accent}77; font-size: 0.85rem; line-height: 1.7; margin-bottom: 16px; }
  .tech-stack { display: flex; flex-wrap: wrap; gap: 8px; }
  .tech-tag { color: ${accent}99; font-size: 0.78rem; }
  .tech-tag::before { content: '['; }
  .tech-tag::after { content: ']'; }

  .exp-item { border-left: 2px solid ${accent}33; padding: 0 0 32px 24px; margin-bottom: 0; position: relative; }
  .exp-item::before { content: ''; position: absolute; left: -5px; top: 6px; width: 8px; height: 8px; background: ${accent}; border-radius: 50%; }
  .exp-role { color: #fff; font-size: 0.95rem; font-weight: 700; margin-bottom: 4px; }
  .exp-company { color: ${accent}; font-size: 0.85rem; margin-bottom: 4px; }
  .exp-duration { color: ${accent}44; font-size: 0.8rem; margin-bottom: 12px; }
  .exp-desc { color: ${accent}77; font-size: 0.85rem; line-height: 1.7; }

  .edu-item { padding: 20px 0; border-bottom: 1px solid ${accent}11; }
  .edu-item:last-child { border-bottom: none; }
  .edu-degree { color: #fff; font-size: 0.95rem; font-weight: 700; margin-bottom: 4px; }
  .edu-inst { color: ${accent}77; font-size: 0.85rem; margin-bottom: 4px; }
  .edu-year { color: ${accent}44; font-size: 0.8rem; }

  footer { text-align: center; padding: 40px; color: ${accent}33; font-size: 0.8rem; border-top: 1px solid ${accent}11; }
  footer::before { content: '> '; }
</style>
</head>
<body>

<div class="scanline"></div>

<nav>
  <div class="logo">${data.name?.split(' ')[0].toLowerCase() || 'portfolio'}.sh</div>
  <div class="links">
    ${showSkills ? '<a href="#skills">skills</a>' : ''}
    ${showProjects ? '<a href="#projects">projects</a>' : ''}
    ${showExperience ? '<a href="#experience">experience</a>' : ''}
    ${showEducation ? '<a href="#education">education</a>' : ''}
  </div>
</nav>

<div class="hero">
  <div class="prompt-line">visitor@portfolio:~$ <span>whoami</span></div>
  <h1>${data.name || 'Your Name'}<span class="cursor"></span></h1>
  <p class="hero-summary">${data.summary || ''}</p>
  <div class="contact-block">
    ${data.email ? `<div class="contact-line"><span class="key">email: </span><span class="value">${data.email}</span></div>` : ''}
    ${data.phone ? `<div class="contact-line"><span class="key">phone: </span><span class="value">${data.phone}</span></div>` : ''}
    ${data.location ? `<div class="contact-line"><span class="key">location: </span><span class="value">${data.location}</span></div>` : ''}
  </div>
  <div class="hero-links">
    ${data.links?.github ? `<a href="${data.links.github}">github</a>` : ''}
    ${data.links?.linkedin ? `<a href="${data.links.linkedin}">linkedin</a>` : ''}
  </div>
</div>

${showSkills && data.skills?.length > 0 ? `
<div class="section-wrap" id="skills">
  <div class="section-cmd">cat skills.txt</div>
  <div class="section-title">Skills</div>
  <div class="skills-list">
    ${data.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
  </div>
</div>` : ''}

${showProjects && data.projects?.length > 0 ? `
<div class="section-wrap" id="projects">
  <div class="section-cmd">ls -la projects/</div>
  <div class="section-title">Projects</div>
  ${data.projects.map(p => `
  <div class="project-card">
    <div class="project-header">
      <span class="project-icon">▶</span>
      <h3>${p.name}</h3>
    </div>
    <p>${p.description}</p>
    <div class="tech-stack">
      ${p.tech?.map(t => `<span class="tech-tag">${t}</span>`).join('') || ''}
    </div>
  </div>`).join('')}
</div>` : ''}

${showExperience && data.experience?.length > 0 && data.experience[0].company ? `
<div class="section-wrap" id="experience">
  <div class="section-cmd">git log --experience</div>
  <div class="section-title">Experience</div>
  ${data.experience.map(e => `
  <div class="exp-item">
    <div class="exp-role">${e.role}</div>
    <div class="exp-company">${e.company}</div>
    <div class="exp-duration">${e.duration}</div>
    <div class="exp-desc">${e.description}</div>
  </div>`).join('')}
</div>` : ''}

${showEducation && data.education?.length > 0 ? `
<div class="section-wrap" id="education">
  <div class="section-cmd">cat education.log</div>
  <div class="section-title">Education</div>
  ${data.education.map(e => `
  <div class="edu-item">
    <div class="edu-degree">${e.degree}</div>
    <div class="edu-inst">${e.institution}</div>
    <div class="edu-year">${e.year}</div>
  </div>`).join('')}
</div>` : ''}

<footer>built with PortfolioAI — ${new Date().getFullYear()}</footer>

</body>
</html>`;
};

export default TerminalTemplate;