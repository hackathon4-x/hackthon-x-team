export async function callClaude({ system, user }) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system,
      messages: [{ role: 'user', content: user }],
    }),
  });
  const data = await res.json();
  const text = (data.content || []).map(b => b.text || '').join('');
  if (!text) throw new Error('Empty response');
  return text;
}
