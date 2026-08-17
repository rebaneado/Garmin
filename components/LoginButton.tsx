import { useEffect, useState } from 'react';
import { getGarminOAuthUrl } from '@/lib/auth';

export default function LoginButton() {
  const [oauthUrl, setOauthUrl] = useState('');

  useEffect(() => {
    setOauthUrl(getGarminOAuthUrl());
  }, []);

  if (!oauthUrl) return null;

  return (
    <a
      href={oauthUrl}
      className="inline-block bg-garmin hover:bg-garmin/90 text-white font-semibold py-3 px-8 rounded-lg transition-colors text-center"
    >
      🏃 Connect to Garmin
    </a>
  );
}
