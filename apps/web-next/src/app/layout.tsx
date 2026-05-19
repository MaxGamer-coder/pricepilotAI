import React from 'react';

export const metadata = {
  title: 'PricePilot AI - South Africa\'s Smart Shopping Engine',
  description: 'Optimize your purchasing power across Takealot, Checkers Sixty60, and Amazon ZA.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, backgroundColor: '#0a0a0a' }}>{children}</body>
    </html>
  );
}
