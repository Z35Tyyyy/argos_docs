import React from 'react';
import Link from 'next/link';

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const sections = [
    { title: 'Quick Start', id: 'quick-start' },
    { title: 'Architecture Overview', id: 'architecture' },
    { title: 'Technical Specifications', id: 'specs' },
    { title: 'Installation', id: 'installation' },
    { title: 'Configuration', id: 'config' },
    { title: 'CLI Reference', id: 'cli' },
    { title: 'Classification', id: 'classification' },
    { title: 'Fingerprinting', id: 'fingerprinting' },
    { title: 'System Configuration', id: 'system-config' },
    { title: 'Audit Ledger', id: 'ledger' },
    { title: 'License', id: 'license' },
  ];

  return (
    <div className="min-h-screen bg-black text-white/90 font-sans selection:bg-white/20">
      {/* Background Mesh (Subtle) */}
      <div className="fixed inset-0 bg-mesh opacity-20 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row relative">
        
        {/* Sidebar */}
        <aside className="w-full md:w-72 md:h-screen md:sticky md:top-0 p-8 md:p-12 border-b md:border-b-0 md:border-r border-white/10 z-20 bg-black/50 backdrop-blur-3xl overflow-y-auto custom-scrollbar flex flex-col">
          <Link href="/" className="block mb-12 group">
            <h1 className="text-2xl font-pixelify font-bold tracking-widest group-hover:text-white transition-colors">
              ARGOS_DOCS
            </h1>
            <div className="h-0.5 w-0 group-hover:w-full bg-white transition-all duration-500" />
          </Link>

          <nav className="space-y-6 flex-1">
            <div className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-semibold mb-4">
              Documentation
            </div>
            <ul className="space-y-3 mb-12">
              {sections.map((section) => (
                <li key={section.id}>
                  <a 
                    href={`#${section.id}`}
                    className="text-sm text-white/60 hover:text-white hover:translate-x-1 transition-all inline-block py-1"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-6 border-t border-white/5">
              <Link 
                href="/"
                className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/40 hover:text-white transition-colors group"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform"><path d="m15 18-6-6 6-6"/></svg>
                Return Home
              </Link>
            </div>
          </nav>

          <div className="mt-12 pt-10 border-t border-white/5">
            <div className="text-[10px] text-white/20 uppercase tracking-widest mb-1">
              Version
            </div>
            <div className="text-xs font-mono text-white/40">v1.0.0</div>
          </div>
        </aside>

        {/* Main Content Space */}
        <main className="flex-1 p-8 md:p-20 md:pb-40 relative z-10 w-full overflow-hidden">
          {children}
          
          {/* Footer inside content area */}
          <footer className="mt-32 pt-16 border-t border-white/5 text-center md:text-left">
            <p className="text-sm text-white/30 tracking-widest uppercase font-pixelify">
              Made with <span className="text-white/60">&lt;3</span> by z35tyyyy
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
