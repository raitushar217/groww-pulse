import "./globals.css";

export const metadata = {
  title: "Groww Weekly Pulse",
  description: "AI-powered Groww app review analysis — 100% free with Groq",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
