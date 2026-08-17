import axios from 'axios';

const GARMIN_API_BASE = 'https://apis.garmin.com';
const GARMIN_STEPS_URL = `${GARMIN_API_BASE}/wellness-service/wellness/dailySummaryHeartRate`;

interface StepsData {
  date: string;
  steps: number;
}

interface MonthlyStats {
  totalSteps: number;
  averageSteps: number;
  maxSteps: number;
  data: StepsData[];
}

export async function fetchGarminSteps(
  accessToken: string,
  startDate: string,
  endDate: string
): Promise<StepsData[]> {
  try {
    const response = await axios.get(
      `${GARMIN_STEPS_URL}?startDate=${startDate}&endDate=${endDate}`,
      {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'User-Agent': 'GarminStepsApp/1.0',
        },
      }
    );

    if (!response.data || !Array.isArray(response.data)) {
      throw new Error('Invalid response from Garmin API');
    }

    return response.data.map((item: any) => ({
      date: item.calendarDate || item.date,
      steps: item.steps || 0,
    }));
  } catch (error: any) {
    console.error('Error fetching Garmin steps:', error);
    if (error.response?.status === 401) {
      throw new Error('Your Garmin session has expired. Please log in again.');
    }
    throw new Error('Failed to fetch steps data from Garmin');
  }
}

export function calculateMonthlyStats(stepsData: StepsData[]): MonthlyStats {
  if (stepsData.length === 0) {
    return {
      totalSteps: 0,
      averageSteps: 0,
      maxSteps: 0,
      data: [],
    };
  }

  const totalSteps = stepsData.reduce((sum, item) => sum + item.steps, 0);
  const averageSteps = Math.round(totalSteps / stepsData.length);
  const maxSteps = Math.max(...stepsData.map(item => item.steps));

  return {
    totalSteps,
    averageSteps,
    maxSteps,
    data: stepsData,
  };
}

export function getDateRange(daysBack: number = 30): { start: string; end: string } {
  const end = new Date();
  const start = new Date(end);
  start.setDate(start.getDate() - daysBack);

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  return {
    start: formatDate(start),
    end: formatDate(end),
  };
}
