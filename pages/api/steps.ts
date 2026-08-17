import type { NextApiRequest, NextApiResponse } from 'next';
import { parse } from 'cookie';
import { verifySession } from '@/lib/auth';
import { fetchGarminSteps, calculateMonthlyStats, getDateRange } from '@/lib/garminApi';

interface StepsResponse {
  success: boolean;
  data?: any;
  error?: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<StepsResponse>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    const cookies = parse(req.headers.cookie || '');
    const sessionToken = cookies.garmin_session;

    if (!sessionToken) {
      return res.status(401).json({
        success: false,
        error: 'Not authenticated'
      });
    }

    const session = verifySession(sessionToken);
    if (!session) {
      return res.status(401).json({
        success: false,
        error: 'Invalid or expired session'
      });
    }

    const daysBack = req.query.daysBack ? parseInt(req.query.daysBack as string) : 30;
    const dateRange = getDateRange(daysBack);

    const stepsData = await fetchGarminSteps(
      session.accessToken,
      dateRange.start,
      dateRange.end
    );

    const monthlyStats = calculateMonthlyStats(stepsData);

    res.status(200).json({
      success: true,
      data: {
        monthly: monthlyStats,
        daily: stepsData,
      },
    });
  } catch (error: any) {
    console.error('Steps API error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch steps data',
    });
  }
}
