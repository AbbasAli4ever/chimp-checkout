import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CheckoutChimp – Protect. Optimize. Scale.",
  description:
    "CheckoutChimp safeguards your payment processors, maximizes approval rates, and keeps your e-commerce cash flow stable, even in high-risk industries.",
  icons: {
    icon: "/images/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
