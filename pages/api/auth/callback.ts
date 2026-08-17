import type { NextApiRequest, NextApiResponse } from 'next';
import { exchangeCodeForToken, createSessionCookie } from '@/lib/auth';

interface CallbackResponse {
  success?: boolean;
  error?: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<CallbackResponse>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { code, state, error } = req.query;

    if (error) {
      return res.redirect(`/?error=${error}`);
    }

    if (!code || typeof code !== 'string') {
      return res.status(400).json({ error: 'Missing authorization code' });
    }

    const session = await exchangeCodeForToken(code);
    const cookie = createSessionCookie(session);

    res.setHeader('Set-Cookie', cookie);
    res.redirect('/');
  } catch (error: any) {
    console.error('OAuth callback error:', error);
    res.redirect(`/?error=${encodeURIComponent(error.message)}`);
  }
}
