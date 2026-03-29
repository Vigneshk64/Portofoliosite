const generatePortfolio = async (resumeData, vibe) => {
  const GROQ_API_KEY = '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';

  const vibePrompts = {
    minimal: 'Clean minimal design. White background, black text, lots of whitespace, simple typography, no gradients, subtle gray borders.',
    dark: 'Dark theme. Background #0d0d0d, white text, purple (#6366f1) accents, card sections with #111 background, modern and sleek.',
    creative: 'Bold and creative. Colorful gradient backgrounds, large typography, vibrant accent colors, modern card layouts, eye-catching.',
    glassmorphism: 'Glassmorphism style. Dark gradient background, frosted glass cards with backdrop-filter blur, semi-transparent elements, soft glowing accents.',
    terminal: 'Terminal/hacker style. Pure black background, green (#00ff00) text, monospace font, command-line aesthetic, no rounded corners.',
  };

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GROQ_API_KEY}`
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      max_tokens: 4000,
      messages: [
        {
          role: 'user',
          content: `You are a portfolio website generator. Generate a complete, beautiful, single-file HTML portfolio website.

Style: ${vibePrompts[vibe]}

Resume Data:
${JSON.stringify(resumeData, null, 2)}

Rules:
- Return ONLY the complete HTML code, nothing else
- No explanation, no markdown, no backticks
- Must be a complete HTML file starting with <!DOCTYPE html>
- All CSS must be inside a <style> tag in the <head>
- Must include sections: Hero, Skills, Projects, Experience, Education
- Must look professional and impressive
- Must be responsive
- Use the exact data provided, do not make up anything`
        }
      ]
    })
  });

  const data = await response.json();
  console.log('Groq generate response:', data);
  return data.choices[0].message.content;
};

export default generatePortfolio;