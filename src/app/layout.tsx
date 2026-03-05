import type { Metadata } from "next";
import "./globals.css";
import "./components.css";

export const metadata: Metadata = {
  title: "IBA — Intelligence Business Analyst",
  description: "A comprehensive AI-powered platform for enterprise analytics, document management, and business operations. Powered by keycenter.ai.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
