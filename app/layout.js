import './globals.css';

export const metadata = {
  title: 'AR Viewer - GLB & USDZ',
  description: 'View 3D models in AR on the web using GLB and USDZ.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
