// Vercel Serverless Function — POST /api/github
// Server-side GitHub REST/GraphQL proxy keeping GITHUB_TOKEN off browser client bundles
import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  const { username = 'siddhantthakur278-bit' } = req.body ?? {};
  const token = (process.env.GITHUB_TOKEN || process.env.VITE_GITHUB_TOKEN || '').trim();

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'ada-hub-app',
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(String(username))}`, { headers }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(String(username))}/repos?sort=updated&per_page=6`,
        { headers }
      ),
    ]);
    const user = userRes.ok ? await userRes.json() : null;
    const repos = reposRes.ok ? await reposRes.json() : [];
    return res.status(200).json({ success: true, user, repos });
  } catch (err: any) {
    return res.status(502).json({ success: false, error: err.message });
  }
}
