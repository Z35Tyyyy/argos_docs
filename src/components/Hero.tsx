'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';


export default function Hero() {
  const [step, setStep] = useState(0);
  const [copied, setCopied] = useState(false);
  const [printedText, setPrintedText] = useState("");

  const command = "pip install git+https://github.com/Z35Tyyyy/Argos.git";

  useEffect(() => {
    // Stage Transitions - Optimized for GPU Performance
    const typingDuration = 2000;
    
    const timers = [
      setTimeout(() => setStep(1), typingDuration + 400),   // Move up
      setTimeout(() => setStep(2), typingDuration + 1400),  // Unfold Terminal Box
      setTimeout(() => setStep(3), typingDuration + 4000),  // Stagger action buttons until after command print
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  // Optimized Character Printing Logic (Delayed until Unfold is complete)
  useEffect(() => {
    if (step >= 2 && printedText.length < command.length) {
      const charTimer = setTimeout(() => {
        setPrintedText(command.slice(0, printedText.length + 1));
      }, 25); 
      return () => clearTimeout(charTimer);
    }
  }, [step, printedText, command]);

  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 font-pixelify select-none">
      
      {/* Brand Identity - GPU Layer */}
      <div 
        className={`typing-container transform-gpu will-change-transform ${
          step >= 1 ? '-translate-y-36 scale-75' : 'translate-y-0 opacity-100'
        }`}
      >

        <h1 className="typing-text text-5xl md:text-8xl font-semibold text-white tracking-[0.2em] uppercase">
          argos_docs
        </h1>
      </div>

      {/* Unified System Unfolding - GPU Layers */}
      <div className="absolute top-[50%] flex flex-col items-center w-full max-w-3xl gap-10 px-4">
        
        {/* Step 2: Integrated Terminal (One Line + Icon) */}
        <div 
          className={`w-full transform-gpu will-change-transform ${
            step >= 2 ? 'unfold-content' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="terminal-box p-4 md:p-6 flex items-center justify-between gap-4 overflow-hidden shadow-2xl">
            <div className="flex items-center gap-3 md:gap-4 flex-1 overflow-hidden">
              <span className="text-white/20 select-none font-mono shrink-0">#</span>
              <code className="text-white/90 text-[10px] md:text-base font-mono selection:bg-white/20 whitespace-nowrap overflow-x-auto no-scrollbar">
                {printedText}
                {printedText.length < command.length && step >= 2 && (
                  <span className="animate-pulse bg-white/50 w-1.5 md:w-2 h-3 md:h-4 inline-block ml-1 align-middle" />
                )}
              </code>
            </div>
            
            <button 
              onClick={handleCopy}
              className="pixel-button p-2 md:p-3 shrink-0 rounded-sm hover:bg-white hover:text-black transition-all flex items-center justify-center min-w-[40px] md:min-w-[48px]"
              aria-label="Copy installation command"
            >
              {copied ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-green-500"><path d="M20 6 9 17l-5-5"/></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-70"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              )}
            </button>
          </div>
        </div>

        {/* Step 3: Call to Actions - Smooth Pop-in */}
        <div 
          className={`flex w-full gap-4 transition-all duration-1000 ease-out transform-gpu will-change-transform ${
            step >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12 pointer-events-none'
          }`}
        >
          <a 
            href="https://github.com/Z35Tyyyy/Argos"
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-button flex-1 py-5 text-center text-[10px] md:text-xs tracking-[0.2em] font-medium rounded-sm flex items-center justify-center gap-3 text-white/40 hover:text-white"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            GITHUB REPO
          </a>
          <Link 
            href="/docs"
            className="pixel-button flex-1 py-5 text-center text-[10px] md:text-xs tracking-[0.2em] font-medium rounded-sm flex items-center justify-center gap-3 text-white/40 hover:text-white"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M8 6h10"/></svg>
            DOCUMENTATION
          </Link>
        </div>



      </div>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

    </div>
  );
}
