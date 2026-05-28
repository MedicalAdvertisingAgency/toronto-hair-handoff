import Script from "next/script";

/**
 * Google Analytics 4 loader. Renders nothing when NEXT_PUBLIC_GA_ID is unset,
 * so previews and local dev stay quiet by default. Set the env var in Vercel
 * (Production scope) to turn analytics on for the live domain.
 *
 * IP anonymization is enabled by default in GA4 - no extra config needed for
 * Canadian PIPEDA/PHIPA-friendly handling. We deliberately set
 * `anonymize_ip: true` anyway so it's explicit if the default ever changes.
 */
export function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  if (!gaId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
