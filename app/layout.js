export const metadata = {
  title: "Plausible Test",
  description: "Simple Next.js app for testing Plausible analytics",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
