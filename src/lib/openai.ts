export async function generateReview(input: string) {
  if (!process.env.OPENAI_API_KEY) throw new Error('OPENAI_API_KEY not set');

  const prompt = `You are an expert code reviewer. Given the following diff or code snippet, provide a concise, structured code review: highlight bugs, suggest improvements, point out style/architecture issues, and propose concrete code fixes when possible.\n\n${input}`;

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are an expert code reviewer.' },
        { role: 'user', content: prompt },
      ],
      max_tokens: 800,
      temperature: 0.2,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`OpenAI error: ${res.status} ${text}`);
  }

  const payload = await res.json();
  const content = payload?.choices?.[0]?.message?.content;
  return content || JSON.stringify(payload);
}
