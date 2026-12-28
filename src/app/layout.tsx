import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Loka — Know before you go",
  description: "Real, live updates from places around Singapore.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
