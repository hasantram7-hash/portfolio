import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Hem Narayan Ram — Portfolio',
  description: 'Self-taught developer & digital creator — websites, apps, and AI-assisted tools.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}