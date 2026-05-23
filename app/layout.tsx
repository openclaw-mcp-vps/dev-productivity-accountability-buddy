import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevBuddy — Anonymous Accountability for Developers",
  description: "Private productivity tracking with anonymous peer accountability groups for developers struggling with motivation."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5fad22a1-6f7e-49ad-9f81-5116e5b16e62"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
