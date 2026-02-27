import type { Metadata } from "next";
import "./globals.css";
import SmoothScroller from "@/components/smooth-scroller";
import { LoaderProvider } from "@/components/loader-provider";
import GlobalLoader from "@/components/global-loader";

export const metadata: Metadata = {
  title: "Construct Computer - AI Agent",
  description: "AI Agent That Works On Your Behalf. Deploy AI agents to the cloud.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans text-white bg-black">
        <LoaderProvider>
          <GlobalLoader />
          <SmoothScroller>
            {children}
          </SmoothScroller>
        </LoaderProvider>
      </body>
    </html>
  );
}
