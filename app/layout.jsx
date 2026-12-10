import './globals.css';

export const metadata = {
  title: 'Tow Lah SG Recovery | 24/7 Towing in Singapore',
  description: '24/7 car towing, vehicle recovery, battery and tyre assistance in Singapore. Call or WhatsApp Tow Lah at +65 8812 8959.',
  icons: { icon: '/assets/logo.webp' },
};

export default function Layout({ children }) {
  return <html lang="en-SG"><body id="home">{children}</body></html>;
}
