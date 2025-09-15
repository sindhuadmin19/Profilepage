import "./globals.css";

export const metadata = {
  title: "Next.js Login Demo",
  description: "Modern login UI with Tailwind",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">{children}</body>
    </html>
  );
}
