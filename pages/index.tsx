import { useState } from 'react';
import axios from 'axios';
import StatsCard from '@/components/StatsCard';
import StepsChart from '@/components/StepsChart';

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

export default function Home() {
  const [garminCookie, setGarminCookie] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<{
    monthly: MonthlyStats;
    daily: StepsData[];
  } | null>(null);
  const [daysBack, setDaysBack] = useState(30);

  const handleFetchSteps = async () => {
    if (!garminCookie.trim()) {
      setError('Please enter your Garmin session cookie');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/api/steps', {
        garminCookie,
        daysBack,
      });

      if (response.data.success) {
        setData(response.data.data);
      } else {
        setError(response.data.error || 'Failed to fetch steps data');
      }
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || err.message || 'An error occurred';
      setError(errorMessage);
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-garmin/10 to-transparent">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Garmin Steps Tracker
          </h1>
          <p className="text-gray-600">
            Track your girlfriend's daily and monthly step progress
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Garmin Session Cookie
            </label>
            <p className="text-xs text-gray-500 mb-3">
              How to get your Garmin cookie: Open Garmin Connect in your browser, press F12, go to DevTools → Application → Cookies, copy the MFA_EXPIRATION_TIME or other Garmin session cookie.
            </p>
            <textarea
              value={garminCookie}
              onChange={(e) => setGarminCookie(e.target.value)}
              placeholder="Paste your Garmin session cookie here..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-garmin focus:border-transparent font-mono text-sm"
              rows={4}
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Days to retrieve
            </label>
            <select
              value={daysBack}
              onChange={(e) => setDaysBack(parseInt(e.target.value))}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-garmin"
            >
              <option value={7}>Last 7 days</option>
              <option value={30}>Last 30 days</option>
              <option value={60}>Last 60 days</option>
              <option value={90}>Last 90 days</option>
            </select>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          <button
            onClick={handleFetchSteps}
            disabled={loading}
            className="w-full bg-garmin hover:bg-garmin/90 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
          >
            {loading ? 'Fetching data...' : 'Fetch Steps Data'}
          </button>
        </div>

        {/* Results Section */}
        {data && (
          <div className="space-y-8">
            {/* Monthly Stats */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Monthly Summary
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatsCard
                  label="Total Steps"
                  value={data.monthly.totalSteps}
                  icon="👟"
                />
                <StatsCard
                  label="Average Daily Steps"
                  value={data.monthly.averageSteps}
                  icon="📊"
                />
                <StatsCard
                  label="Best Day"
                  value={data.monthly.maxSteps}
                  icon="🏆"
                />
              </div>
            </div>

            {/* Daily Chart */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Daily Steps
              </h2>
              <StepsChart data={data.daily} />
            </div>

            {/* Daily Table */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Daily Breakdown
              </h2>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-garmin text-white">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-medium">Date</th>
                        <th className="px-6 py-3 text-left text-sm font-medium">Steps</th>
                        <th className="px-6 py-3 text-left text-sm font-medium">Progress</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {data.daily.map((day, idx) => (
                        <tr key={idx} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm text-gray-900">
                            {new Date(day.date).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                            {day.steps.toLocaleString()}
                          </td>
                          <td className="px-6 py-4">
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-garmin h-2 rounded-full"
                                style={{
                                  width: `${Math.min(
                                    (day.steps / 10000) * 100,
                                    100
                                  )}%`,
                                }}
                              />
                            </div>
                            <p className="text-xs text-gray-500 mt-1">
                              {Math.round((day.steps / 10000) * 100)}% of 10k goal
                            </p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {!data && !loading && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg">
              Enter your Garmin credentials to view steps data
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
