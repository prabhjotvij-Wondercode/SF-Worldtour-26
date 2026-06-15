export const metadata = {
  title: "Wondercode Memory Match",
  description: "Booth memory match game — beat the clock, win prizes, climb the leaderboard.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
