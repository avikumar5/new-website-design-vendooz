// layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Loader from "./components/loader";
import TransitionProvider from "./components/TransitionProvider";
import LenisProvider from "./components/providers/LenisProvider";
import PageTransition from "./components/PageTransition";

export const metadata: Metadata = {
  title: "Vihan Tech",
  description: "Vihan Tech Website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <TransitionProvider>
          <Loader />
          <PageTransition />
          <LenisProvider>{children}</LenisProvider>
        </TransitionProvider>
      </body>
    </html>
  );
}
