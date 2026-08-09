# Production Verification

## Local release candidate

- Next.js production build: passed
- TypeScript strict check: passed
- Production dependency audit: 0 known vulnerabilities
- Responsive browser checks: passed at 320, 375, 414, 768, and 1440 pixels
- Languages: English, Spanish, and French
- Appearance: system default with working light and dark controls
- Browser checks: no horizontal overflow, broken images, unlabeled images, or console errors
- Interaction checks: FAQ, language navigation, theme control, and keyboard focus passed
- Lighthouse mobile: Performance 98, Accessibility 100, Best Practices 100, SEO 92
- Largest Contentful Paint: 2.38 seconds under simulated mobile throttling
- Cumulative Layout Shift: 0
- Transferred page weight: 274 KB in the Lighthouse mobile run

## Public URL checks

Public production URLs and checks are recorded after deployment. A production URL is not considered verified until the marketing, privacy, support, terms, language, robots, sitemap, and Open Graph endpoints return successful public responses.
