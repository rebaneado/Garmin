import jwt from 'jsonwebtoken';
import { serialize } from 'cookie';

const SECRET = process.env.SESSION_SECRET || 'your-secret-key';

export interface GarminSession {
  accessToken: string;
  refreshToken?: string;
  userId?: string;
  expiresAt: number;
}

export function createSessionCookie(session: GarminSession): string {
  const token = jwt.sign(session, SECRET, { expiresIn: '7d' });
  return serialize('garmin_session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60,
    path: '/',
  });
}

export function getGarminOAuthUrl(): string {
  const clientId = process.env.GARMIN_CLIENT_ID;
  const redirectUri = process.env.GARMIN_CALLBACK_URL;
  const scope = 'activity:read_all';

  const params = new URLSearchParams({
    client_id: clientId!,
    redirect_uri: redirectUri!,
    response_type: 'code',
    scope,
  });

  return `https://connect.garmin.com/oauthserver/oauth/authorize?${params.toString()}`;
}

export async function exchangeCodeForToken(code: string): Promise<GarminSession> {
  try {
    const response = await fetch('https://connect.garmin.com/oauthserver/oauth/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        code,
        client_id: process.env.GARMIN_CLIENT_ID!,
        client_secret: process.env.GARMIN_CLIENT_SECRET!,
        grant_type: 'authorization_code',
        redirect_uri: process.env.GARMIN_CALLBACK_URL!,
      }),
    });

    if (!response.ok) {
      throw new Error(`Token exchange failed: ${response.statusText}`);
    }

    const data = await response.json();

    return {
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
      userId: data.scope?.split(' ')[0],
      expiresAt: Date.now() + (data.expires_in * 1000),
    };
  } catch (error) {
    console.error('OAuth token exchange error:', error);
    throw error;
  }
}

export function verifySession(token: string): GarminSession | null {
  try {
    return jwt.verify(token, SECRET) as GarminSession;
  } catch {
    return null;
  }
}
