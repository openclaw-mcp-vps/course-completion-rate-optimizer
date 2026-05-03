import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CourseNudge — Boost Online Course Completion Rates",
  description: "Track student progress and send personalized AI-powered nudges via email/SMS to improve course completion rates."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ec57da0e-7cb3-4359-8307-abc53094e0e6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
