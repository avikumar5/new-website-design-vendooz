"use client";
import Link from 'next/link';
import Header from './components/Header';
import Header2 from './components/header2';
import Footer from "./components/landing_page/Footer";
import SplitTextReveal from './components/SplitTextReveal';
import { useTransitionContext } from './components/TransitionProvider';

export default function NotFound() {
  const { isTransitionComplete } = useTransitionContext();

  return (
    <div className="bg-surface pt-24 lg:pt-0 min-h-screen flex flex-col justify-between font-sans">
      <Header />
      <Header2 />

      <main className="flex-grow flex flex-col items-center justify-center px-6 py-20 text-center relative overflow-hidden">
        {/* Background Decorative Grid Lines matching general branding */}
        <div className="absolute inset-0 hidden lg:block pointer-events-none">
          <div className="h-full w-full relative max-w-screen mx-auto">
            <div className="absolute left-1/3 w-px bg-border h-full" />
            <div className="absolute left-2/3 w-px bg-border h-full" />
          </div>
        </div>

        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
          {/* Outsized 404 text backdrop */}
          <h1 className="text-[12rem] sm:text-[14rem] md:text-[16rem] font-bold leading-none tracking-tighter text-primary select-none font-sans mb-4">
            404
          </h1>

          {/* Subtitle */}
          {isTransitionComplete && (
            <SplitTextReveal
              text="Lost in the Vending Loop?"
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-text mb-4 leading-tight"
              as="h2"
              triggerOnScroll={false}
              delay={0.2}
              duration={0.8}
              stagger={0.03}
              ease="power3.out"
            />
          )}

          {/* Message */}
          {isTransitionComplete && (
            <SplitTextReveal
              text="The space you are looking for has been relocated or does not exist."
              className="text-text-muted text-base sm:text-lg xl:text-xl max-w-md mb-10"
              as="p"
              triggerOnScroll={false}
              delay={0.5}
              duration={0.8}
              stagger={0.01}
              ease="power3.out"
            />
          )}

          {/* Premium Home Button */}
          <Link
            href="/"
            className="group relative flex items-center gap-3 sm:gap-4 xl:gap-5 2xl:gap-6 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full border border-gray-700 bg-surface-2 text-text text-sm sm:text-base xl:text-lg 2xl:text-xl font-medium transition-all duration-300 hover:bg-surface shadow-sm hover:shadow-md"
          >
            <span>Back to home</span>
            <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 xl:w-12 xl:h-12 2xl:w-14 2xl:h-14 rounded-full bg-surface group-hover:bg-surface-2 transition-colors duration-300 overflow-hidden">
              <svg
                className="absolute left-1/2 -translate-x-1/2 opacity-100 group-hover:opacity-0 transition-all duration-300 w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7"
                viewBox="0 0 24 24" fill="none"
              >
                <path d="M4 12H20M20 12L14 6M20 12L14 18"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <svg
                className="absolute left-full opacity-0 group-hover:left-1/2 group-hover:opacity-100 -translate-x-1/2 transition-all duration-300 w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7"
                viewBox="0 0 24 24" fill="none"
              >
                <path d="M4 12H20M20 12L14 6M20 12L14 18"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
