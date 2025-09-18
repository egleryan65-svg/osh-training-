  // components/Analytics/GoogleAnalytics.jsx
  import Script from 'next/script';

  const GoogleAnalytics = ({ trackingId }) => {
    return (
      <>
        <Script
          strategy="lazyOnload"
          src={`https://www.googletagmanager.com/gtag/js?id=${trackingId}`}
        />
        <Script strategy="lazyOnload" id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${trackingId}', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
      </>
    );
  };

  export default GoogleAnalytics; 