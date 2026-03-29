const extractResumeData = async (file) => {
const GROQ_API_KEY = process.env.REACT_APP_GROQ_API_KEY;
  // Extract text from PDF
  const extractText = () => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const { getDocument, GlobalWorkerOptions } = await import('pdfjs-dist');
        GlobalWorkerOptions.workerSrc = new URL(
          'pdfjs-dist/build/pdf.worker.mjs',
          import.meta.url
        ).toString();

        const pdf = await getDocument({ data: new Uint8Array(reader.result) }).promise;
        let fullText = '';
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          fullText += content.items.map(item => item.str).join(' ') + '\n';
        }
        resolve(fullText);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });

  const fullText = await extractText();

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GROQ_API_KEY}`
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'user',
          content: `Extract from this resume and return ONLY JSON, no markdown, no explanation:
{
  "name": "",
  "email": "",
  "phone": "",
  "location": "",
  "summary": "",
  "skills": [],
  "experience": [{ "company": "", "role": "", "duration": "", "description": "" }],
  "projects": [{ "name": "", "description": "", "tech": [] }],
  "education": [{ "degree": "", "institution": "", "year": "" }],
  "links": { "github": "", "linkedin": "" }
}

Resume:
${fullText}`
        }
      ]
    })
  });

  const data = await response.json();
  console.log('Groq response:', data);
  const text = data.choices[0].message.content;
  const clean = text.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
};

export default extractResumeData;