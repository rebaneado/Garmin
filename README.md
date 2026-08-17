# Garmin Steps Web App

A modern web application to fetch and display your girlfriend's Garmin steps data, including daily and monthly statistics.

## Features

- 📊 **Daily Steps Tracking**: View steps for each day in an interactive chart
- 📈 **Monthly Statistics**: See total steps, average daily steps, and best day
- 📅 **Flexible Date Ranges**: Choose between 7, 30, 60, or 90 days of data
- 💾 **Daily Breakdown Table**: Detailed view of each day with progress bars
- 🎨 **Modern UI**: Clean, responsive design with Tailwind CSS

## Prerequisites

- Node.js 16+ and npm
- A Garmin Connect account with step data
- Garmin session cookie (instructions below)

## Setup

### 1. Clone and Install

```bash
npm install
```

### 2. Environment Variables

Copy the example environment file and update with your Garmin credentials:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your Garmin credentials.

### 3. Get Your Garmin Session Cookie

To fetch data from Garmin, you need a valid session cookie:

1. Open [Garmin Connect](https://connect.garmin.com) in your browser
2. Log in with your Garmin account
3. Press `F12` to open Developer Tools
4. Go to **Application** tab → **Cookies**
5. Find a Garmin session cookie (look for `MFA_EXPIRATION_TIME`, `_ga_XXXXX`, or similar)
6. Copy the cookie value and paste it into the app

**Note**: Session cookies expire periodically. You may need to refresh and get a new cookie if the app stops working.

## Running the Application

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production

```bash
npm run build
npm start
```

## How to Use

1. **Start the app** and navigate to the home page
2. **Paste your Garmin session cookie** in the input field
3. **Select the date range** (7, 30, 60, or 90 days)
4. **Click "Fetch Steps Data"** to retrieve the data
5. **View your statistics**:
   - Monthly summary with totals and averages
   - Interactive bar chart showing daily steps
   - Detailed table with each day's progress

## API Endpoints

### POST `/api/steps`

Fetches steps data from Garmin Connect.

**Request:**
```json
{
  "garminCookie": "your_session_cookie_here",
  "daysBack": 30
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "monthly": {
      "totalSteps": 250000,
      "averageSteps": 8333,
      "maxSteps": 15000,
      "data": [...]
    },
    "daily": [
      { "date": "2024-08-01", "steps": 8500 },
      ...
    ]
  }
}
```

## Project Structure

```
.
├── pages/
│   ├── api/
│   │   └── steps.ts         # API route for fetching steps
│   ├── _app.tsx             # Next.js app wrapper
│   └── index.tsx            # Main dashboard page
├── components/
│   ├── StatsCard.tsx        # Statistics card component
│   └── StepsChart.tsx       # Chart component
├── lib/
│   └── garminApi.ts         # Garmin API integration
├── styles/
│   └── globals.css          # Global styles
└── package.json             # Dependencies
```

## Tech Stack

- **Frontend**: React 18, Next.js 14, TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **HTTP**: Axios
- **Date Utils**: date-fns

## Troubleshooting

### "Invalid response from Garmin API"
- Your session cookie may have expired
- Get a new cookie by logging back into Garmin Connect

### "Failed to fetch steps data"
- Ensure your cookie is valid and hasn't expired
- Check that Garmin's API is accessible
- Verify your internet connection

### CORS Issues
- Make sure you're using the app through the Next.js server
- Don't access the API directly from the browser

## Security Notes

- Never commit `.env.local` with real credentials
- Session cookies contain sensitive authentication data
- Keep your Garmin password secure
- Consider using environment variables in a `.env.local` file

## Future Enhancements

- [ ] OAuth integration with Garmin API
- [ ] Database caching to reduce API calls
- [ ] Multiple user support
- [ ] Goal tracking and notifications
- [ ] Weekly/monthly comparisons
- [ ] Export data to CSV
- [ ] Dark mode support

## License

MIT

## Support

For issues or feature requests, please open an issue in the repository.
