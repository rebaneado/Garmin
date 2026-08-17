# Garmin Steps Web App

A modern web application to fetch and display your girlfriend's Garmin steps data, including daily and monthly statistics. Simple OAuth integration - just click "Connect to Garmin" to get started!

## Features

- 🔐 **OAuth Authentication**: Secure login with Garmin Connect - no manual cookie copying needed
- 📊 **Daily Steps Tracking**: View steps for each day in an interactive chart
- 📈 **Monthly Statistics**: See total steps, average daily steps, and best day
- 📅 **Flexible Date Ranges**: Choose between 7, 30, 60, or 90 days of data
- 💾 **Daily Breakdown Table**: Detailed view of each day with progress bars
- 🎨 **Modern UI**: Clean, responsive design with Tailwind CSS
- ⏱️ **Auto-Refresh**: Easily refresh data with one click

## Prerequisites

- Node.js 16+ and npm
- A Garmin Connect account
- Garmin OAuth app credentials (see setup)

## Setup

### 1. Clone and Install

```bash
git clone https://github.com/rebaneado/Garmin.git
cd Garmin
npm install
```

### 2. Create Garmin OAuth App

1. Go to [Garmin Developer Console](https://developer.garmin.com/cloud-api/connect/getting-started/)
2. Create a new OAuth application
3. Note your **Client ID** and **Client Secret**
4. Set the OAuth Callback URL to `http://localhost:3000/api/auth/callback` (or your deployed URL)

### 3. Environment Variables

Copy the example and add your Garmin OAuth credentials:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```env
GARMIN_CLIENT_ID=your_client_id_here
GARMIN_CLIENT_SECRET=your_client_secret_here
GARMIN_CALLBACK_URL=http://localhost:3000/api/auth/callback
SESSION_SECRET=your_random_secret_key_here
```

Generate a random session secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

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

1. **Open the app** at [http://localhost:3000](http://localhost:3000)
2. **Click "Connect to Garmin"** button
3. **Authorize the app** (you'll be redirected to Garmin)
4. **View your data**:
   - You'll be automatically logged in
   - Select a date range (7, 30, 60, or 90 days)
   - Click "Refresh Data" to fetch steps
   - View monthly stats, charts, and daily breakdown
5. **Click "Logout"** when done

## API Endpoints

### GET `/api/steps?daysBack=30`

Fetches steps data from Garmin Connect (requires authentication).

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

### POST `/api/auth/logout`

Logs out the current user and clears the session.

## Project Structure

```
.
├── pages/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── callback.ts  # OAuth callback handler
│   │   │   ├── check.ts     # Check authentication status
│   │   │   └── logout.ts    # Logout endpoint
│   │   └── steps.ts         # API route for fetching steps
│   ├── _app.tsx             # Next.js app wrapper
│   └── index.tsx            # Main dashboard page
├── components/
│   ├── StatsCard.tsx        # Statistics card component
│   ├── StepsChart.tsx       # Chart component
│   └── LoginButton.tsx      # Garmin OAuth login button
├── lib/
│   ├── auth.ts              # OAuth and session handling
│   ├── garminApi.ts         # Garmin API integration
│   └── useAuth.ts           # Auth hook for components
├── styles/
│   └── globals.css          # Global styles
└── package.json             # Dependencies
```

## Tech Stack

- **Frontend**: React 18, Next.js 14, TypeScript
- **Authentication**: JWT with secure HTTP-only cookies
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **HTTP**: Axios
- **Date Utils**: date-fns

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `GARMIN_CLIENT_ID` | Your Garmin OAuth Client ID | `abc123...` |
| `GARMIN_CLIENT_SECRET` | Your Garmin OAuth Client Secret | `xyz789...` |
| `GARMIN_CALLBACK_URL` | OAuth callback URL | `http://localhost:3000/api/auth/callback` |
| `NEXT_PUBLIC_CALLBACK_URL` | Public callback URL (for frontend) | `http://localhost:3000/api/auth/callback` |
| `SESSION_SECRET` | Secret for signing session tokens | Random 32-byte hex string |

## Troubleshooting

### "Connect to Garmin" button not working
- Verify your `GARMIN_CLIENT_ID` and `GARMIN_CLIENT_SECRET` are correct
- Check that your callback URL matches in both your Garmin app settings and `.env.local`
- Make sure the Garmin OAuth app is activated

### "Not authenticated" error
- Your session has expired - click logout and log back in
- Clear browser cookies and try again
- Check that `SESSION_SECRET` is set in `.env.local`

### "Invalid or expired session"
- Sessions expire after 7 days
- Log out and log back in
- Refresh the page if the session seems stuck

### API errors
- Check that Garmin's API is accessible
- Verify your OAuth token hasn't expired
- Check browser console for detailed error messages

## Security Notes

- ✅ Passwords are never stored - OAuth handles authentication securely
- ✅ Sessions are encrypted with JWT tokens
- ✅ Cookies are HTTP-only (can't be accessed by JavaScript)
- ✅ Environment variables are not exposed to the frontend (except `NEXT_PUBLIC_*`)
- ❌ Never commit `.env.local` with real credentials
- ❌ Never share your `SESSION_SECRET` or OAuth credentials

## Deployment

### To Vercel

1. Push to GitHub
2. Connect your repo to Vercel
3. Set environment variables in Vercel dashboard:
   - `GARMIN_CLIENT_ID`
   - `GARMIN_CLIENT_SECRET`
   - `GARMIN_CALLBACK_URL` (your Vercel domain)
   - `SESSION_SECRET`
4. Update your Garmin OAuth app callback URL to your Vercel domain

### To Other Platforms

Update `GARMIN_CALLBACK_URL` and `NEXT_PUBLIC_CALLBACK_URL` to your production domain.

## Future Enhancements

- [ ] Database caching to reduce API calls
- [ ] Multiple girlfriend profiles support
- [ ] Goal tracking and notifications
- [ ] Weekly/monthly comparisons
- [ ] Export data to CSV/PDF
- [ ] Dark mode support
- [ ] Mobile app
- [ ] Email notifications

## License

MIT

## Support

For issues or feature requests, please open an issue in the repository.
