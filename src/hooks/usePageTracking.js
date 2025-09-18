// hooks/usePageTracking.js - Page view tracking
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { trackPageView } from '../utils/analytics';

export const usePageTracking = () => {
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = (url) => {
      trackPageView(url);
    };

    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router.events]);
};