import type { NextApiRequest, NextApiResponse } from 'next';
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
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    const { garminCookie, daysBack = 30 } = req.body;

    if (!garminCookie) {
      return res.status(400).json({
        success: false,
        error: 'Garmin session cookie is required'
      });
    }

    const dateRange = getDateRange(daysBack);
    const stepsData = await fetchGarminSteps(
      garminCookie,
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
