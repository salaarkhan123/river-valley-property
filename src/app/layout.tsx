import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/inter-tight";
import "@fontsource/archivo-black/latin-400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "River Valley Cleaning & Hauling | Edmonton cleaning, hauling and outdoor work",
    template: "%s | River Valley Cleaning & Hauling",
  },
  description:
    "Junk removal, moving help, cleaning, power washing, lawn care, windows and gutters, snow removal and holiday lights across Edmonton.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-CA" className="h-full">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
