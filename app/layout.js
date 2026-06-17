import './globals.css';

export const metadata = {
  title: 'Outbound Engine',
  description: 'Personalized outbound for Easel.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
