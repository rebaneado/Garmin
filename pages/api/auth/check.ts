import type { NextApiRequest, NextApiResponse } from 'next';
import { parse } from 'cookie';
import { verifySession } from '@/lib/auth';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const cookies = parse(req.headers.cookie || '');
    const sessionToken = cookies.garmin_session;

    if (!sessionToken) {
      return res.status(401).json({ authenticated: false });
    }

    const session = verifySession(sessionToken);
    if (!session) {
      return res.status(401).json({ authenticated: false });
    }

    res.status(200).json({ authenticated: true });
  } catch {
    res.status(401).json({ authenticated: false });
  }
}
