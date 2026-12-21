import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/oswald";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "River Valley Property Co. | Edmonton property services",
    template: "%s | River Valley Property Co.",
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
