import localFont from 'next/font/local';
import './globals.css';

const display = localFont({
  src: '../fonts/NixieOne-Regular.woff2',
  variable: '--font-display',
  weight: '400',
  display: 'swap',
});

const body = localFont({
  src: [
    { path: '../fonts/Poppins-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/Poppins-SemiBold.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  title: 'Flowers & Fire Yoga – Gili Air',
  description:
    'Yoga studio, vegetarian wholefoods café and lumbung bungalows on Gili Air: daily drop-in classes at our treehouse Yoga Garden and Seaside Yoga studio, weekly workshops and yoga stays.',
  icons: { icon: '/brand/icon-64.png' },
};

export const viewport = {
  themeColor: '#2B1D27',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
