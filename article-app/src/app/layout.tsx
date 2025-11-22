import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Futsal Functional Fatigue Study",
  description:
    "Original research article on functional fatigue and lower extremity kinematics in elite female futsal players.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
