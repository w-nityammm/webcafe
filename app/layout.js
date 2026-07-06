import './globals.css';

export const metadata = {
  title: 'Vineet Taral & Associates | Chartered Accountants',
  description:
    'Leading Chartered Accountancy firm offering comprehensive audit, taxation, corporate advisory, and compliance services. Trusted by 500+ clients across India.',
  keywords: 'chartered accountant, CA firm, audit, taxation, GST, corporate advisory, compliance',
  openGraph: {
    title: 'Vineet Taral & Associates | Chartered Accountants',
    description:
      'Leading CA firm offering audit, taxation, corporate advisory and compliance services.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}
