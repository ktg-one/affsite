import React from 'react';
import StyledComponentsRegistry from '../lib/registry';
import Providers from './providers';

export const metadata = {
  title: 'Affordable Audio — Big Sound. Small Price.',
  icons: {
    icon: '/favicon.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/yzi3byl.css" />
        <style>{`
          @font-face {
            font-family: calibre;
            font-weight: 400;
            font-style: normal;
            font-display: swap;
            src: url('/fonts/CalibreTest-Regular.otf') format('opentype'),
              url('/fonts/calibre-test-regular.woff') format('woff');
          }
          @font-face {
            font-family: calibre;
            font-weight: 900;
            font-style: normal;
            font-display: swap;
            src: url('/fonts/CalibreTest-Black.otf') format('opentype'),
              url('/fonts/calibre-test-black.woff') format('woff');
          }
        `}</style>
      </head>
      <body>
        <StyledComponentsRegistry>
          <Providers>{children}</Providers>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
