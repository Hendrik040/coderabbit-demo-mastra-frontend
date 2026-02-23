import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mastra AI Chat',
  description: 'CodeRabbit multi-repo review demo',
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
