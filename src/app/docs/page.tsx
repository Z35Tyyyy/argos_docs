import React from 'react';

const Terminal = ({ children, command = false, title }: { children: React.ReactNode, command?: boolean, title?: string }) => (
  <div className="terminal-box my-6 p-5 bg-white/[0.02] border border-white/10 rounded-lg overflow-x-auto font-mono text-sm shadow-inner group transition-all hover:bg-white/[0.04]">
    <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
      <div className="flex items-center gap-3 opacity-20 select-none group-hover:opacity-40 transition-opacity">
        <div className="w-2 h-2 rounded-full bg-white" />
        <div className="w-2 h-2 rounded-full bg-white/50" />
        <div className="w-2 h-2 rounded-full bg-white/20" />
      </div>
      {title && <span className="text-[10px] uppercase tracking-widest text-white/20 font-sans">{title}</span>}
    </div>
    <div className="flex gap-4">
      {command && <span className="text-white/30">$</span>}
      <pre className="text-white/80 whitespace-pre-wrap flex-1">{children}</pre>
    </div>
  </div>
);

const SeverityCard = ({ level, children, description }: { level: 'CRITICAL' | 'SUSPICIOUS' | 'ROUTINE', children: React.ReactNode, description: string }) => {
  const colors = {
    CRITICAL: 'text-white border-white bg-white/5',
    SUSPICIOUS: 'text-white/70 border-white/20 bg-white/[0.02]',
    ROUTINE: 'text-white/40 border-white/10 bg-transparent',
  };
  
  return (
    <div className={`p-6 border rounded-sm mb-6 ${colors[level]} transition-all hover:scale-[1.01]`}>
      <div className="flex items-center justify-between mb-4">
        <span className="font-pixelify tracking-widest uppercase text-xs font-bold">{level}</span>
        <span className="text-[10px] uppercase opacity-40">Risk Level: {level === 'CRITICAL' ? 'High' : level === 'SUSPICIOUS' ? 'Medium' : 'Low'}</span>
      </div>
      <p className="text-sm italic mb-4 opacity-80">{description}</p>
      <ul className="list-disc list-inside space-y-2 text-sm opacity-90">
        {children}
      </ul>
    </div>
  );
};

const CommandCard = ({ 
  cmd, 
  objective, 
  usageNote, 
  args, 
  sample 
}: { 
  cmd: string, 
  objective: string, 
  usageNote?: string, 
  args: { flag: string, desc: string }[], 
  sample: string 
}) => (
  <div className="p-8 border border-white/10 bg-white/[0.01] rounded-sm mb-12 hover:border-white/20 transition-all">
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <h4 className="text-xl font-mono text-white tracking-tight">{cmd}</h4>
      <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold border border-white/10 px-3 py-1 rounded-full">Command Reference</span>
    </div>
    
    <div className="mb-8">
      <p className="text-sm text-white/80 leading-relaxed mb-4 italic border-l-2 border-white/20 pl-4">{objective}</p>
      {usageNote && <p className="text-[11px] uppercase tracking-widest text-white/30 font-semibold">{usageNote}</p>}
    </div>

    <div className="space-y-4 mb-10">
      <h5 className="text-[10px] uppercase tracking-widest text-white/20 mb-4">Options & Flags</h5>
      {args.map((arg, i) => (
        <div key={i} className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 border-b border-white/[0.03] pb-3 last:border-0">
          <code className="text-blue-400 text-xs font-mono shrink-0 md:w-40">{arg.flag}</code>
          <p className="text-sm text-white/50 leading-snug">{arg.desc}</p>
        </div>
      ))}
    </div>

    <div className="mt-8">
      <h5 className="text-[10px] uppercase tracking-widest text-white/20 mb-2">Usage Sample</h5>
      <Terminal command title="cmd">{sample}</Terminal>
    </div>
  </div>
);

export default function DocsPage() {
  return (
    <article className="prose prose-invert prose-white max-w-none">
      
      <header className="mb-20">
        <h1 className="text-4xl md:text-6xl font-pixelify mb-8 tracking-tighter">
          Specification
        </h1>
        <p className="text-xl text-white/60 leading-relaxed font-light max-w-3xl border-l border-white/20 pl-8">
          Argos is a high-assurance File Integrity Monitoring (FIM) system designed for security-critical environments. 
          It employs cryptographic hash chaining and behavioral analysis to detect, classify, and explain 
          unauthorized modifications to the filesystem perimeter.
        </p>
      </header>

      <section id="quick-start" className="mb-24 scroll-mt-24">
        <h2 className="text-2xl font-pixelify border-b border-white/10 pb-4 mb-10 text-white">Quick Start</h2>
        <div className="space-y-12">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-2">01. Initialize the Baseline</h3>
            <p className="text-sm opacity-70 mb-4 font-mono">Establish the "Known-Good" state of your target directory.</p>
            <Terminal command>argos init /path/to/project --name v1.0</Terminal>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-2">02. Continuous Monitoring</h3>
            <p className="text-sm opacity-70 mb-4 font-mono">Initiate the Watch engine to detect real-time drifts.</p>
            <Terminal command>argos watch /path/to/project</Terminal>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-2">03. Audit and Explain</h3>
            <p className="text-sm opacity-70 mb-4 font-mono">Perform a deep-audit with AI-assisted classification of anomalies.</p>
            <Terminal command>argos check /path/to/project --explain</Terminal>
          </div>
        </div>
      </section>

      <section id="architecture" className="mb-24 scroll-mt-24">
        <h2 className="text-2xl font-pixelify border-b border-white/10 pb-4 mb-10 text-white">Architecture Overview</h2>
        <p className="opacity-70 leading-relaxed mb-10">
          Argos operates on a stateless-scan/stateful-comparison model. The system establishes a "Baseline" by computing immutable fingerprints for all target assets.
        </p>
        <div className="border-l-2 border-white/5 pl-8 space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-6">Operation Pipeline</h3>
          {[
            { t: 'Baseline Initialization', d: 'Recursive traversal of the target directory to establish cryptographic and behavioral identity.' },
            { t: 'Snapshot Comparison', d: 'Delta analysis between the active state and a stored baseline.' },
            { t: 'Semantic Inspection', d: 'Deep analysis of code structural changes using Abstract Syntax Trees (AST).' },
            { t: 'Behavioral Classification', d: 'Heuristic evaluation of changes to determine intent and risk.' },
            { t: 'Ledger Append', d: 'Recording the event in an append-only, cryptographically chained audit log.' }
          ].map((item, i) => (
            <div key={i} className="group">
              <span className="text-[10px] text-white/20 block mb-1">0{i+1}</span>
              <h4 className="text-sm font-semibold mb-1 group-hover:text-white transition-colors">{item.t}</h4>
              <p className="text-sm text-white/40">{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="specs" className="mb-24 scroll-mt-24">
        <h2 className="text-2xl font-pixelify border-b border-white/10 pb-4 mb-10 text-white">Technical Specifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h4 className="text-sm font-bold mb-4 uppercase tracking-widest opacity-40">Cryptographic Foundation</h4>
            <p className="text-sm opacity-60 leading-relaxed">
              Argos supports SHA-256 and SHA-512 algorithms for content hashing. The selection is configurable based on the required collision resistance and performance profiles of the target environment.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-bold mb-4 uppercase tracking-widest opacity-40">Tamper-Evident Ledger</h4>
            <p className="text-sm opacity-60 leading-relaxed">
              The audit log (Ledger) is implemented as a hash chain. Each entry N contains a hash of its own data concatenated with the hash of entry N − 1. This ensures that any modification of the audit history results in a detectable break.
            </p>
          </div>
        </div>
      </section>

      <section id="installation" className="mb-24 scroll-mt-24">
        <h2 className="text-2xl font-pixelify border-b border-white/10 pb-4 mb-10 text-white">Installation and Deployment</h2>
        
        <div className="mb-12">
          <h3 className="text-sm font-bold mb-6 uppercase tracking-widest opacity-40">Requirements</h3>
          <ul className="list-none space-y-2 text-sm opacity-70">
            <li>• Python 3.8 or higher</li>
            <li>• SQLite 3.x</li>
          </ul>
        </div>

        <div className="space-y-12">
          <div>
            <h3 className="text-sm font-bold mb-4 uppercase tracking-widest">Standard Installation</h3>
            <Terminal title="bash">pip install git+https://github.com/Z35Tyyyy/Argos.git</Terminal>
          </div>

          <div>
            <h3 className="text-sm font-bold mb-4 uppercase tracking-widest">Recommended (Isolated Environment)</h3>
            <div className="space-y-8 pl-6 border-l border-white/10">
              <div>
                <p className="text-xs mb-3 uppercase tracking-widest text-white/30">01. Initialize Environment</p>
                <Terminal title="terminal">python -m venv venv</Terminal>
              </div>
              <div>
                <p className="text-xs mb-3 uppercase tracking-widest text-white/30">02. Activation</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] text-white/40 block mb-1">PowerShell</span>
                    <code className="text-[10px] bg-white/10 p-1">.\venv\Scripts\Activate.ps1</code>
                  </div>
                  <div>
                    <span className="text-[10px] text-white/40 block mb-1">Bash/Zsh</span>
                    <code className="text-[10px] bg-white/10 p-1">source venv/bin/activate</code>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-xs mb-3 uppercase tracking-widest text-white/30">03. Local Installation</p>
                <Terminal title="terminal">pip install .</Terminal>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="config" className="mb-24 scroll-mt-24">
        <h2 className="text-2xl font-pixelify border-b border-white/10 pb-4 mb-10 text-white">Global Configuration</h2>
        <h3 className="text-sm font-bold mb-4 uppercase tracking-widest opacity-40">Groq AI Integration</h3>
        <p className="text-sm opacity-60 mb-10">To enable the AI-assisted explanation feature (--explain), provide a valid Groq API key in the GROQ_API_KEY environment variable.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <Terminal title="Windows (PS)">$env:GROQ_API_KEY = "your_api_key_here"</Terminal>
          <Terminal title="Unix/macOS">export GROQ_API_KEY="your_api_key_here"</Terminal>
        </div>

        <div className="p-8 border border-white/10 bg-white/[0.01]">
          <h4 className="text-xs font-bold mb-6 uppercase tracking-widest">Persistent Setup (Windows)</h4>
          <ol className="list-none space-y-4 text-sm opacity-60">
            <li><span className="text-white ml-[-1.5rem] mr-2 text-[10px]">1.</span> Search for **Environment Variables** in the Start Menu.</li>
            <li><span className="text-white ml-[-1.5rem] mr-2 text-[10px]">2.</span> Under "User variables", click **New**.</li>
            <li><span className="text-white ml-[-1.5rem] mr-2 text-[10px]">3.</span> Variable name: <code className="text-white bg-white/10 px-1">GROQ_API_KEY</code></li>
            <li><span className="text-white ml-[-1.5rem] mr-2 text-[10px]">4.</span> Variable value: Paste your key from [console.groq.com](https://console.groq.com)</li>
          </ol>
        </div>
      </section>

      <section id="cli" className="mb-24 scroll-mt-24">
        <h2 className="text-2xl font-pixelify border-b border-white/10 pb-4 mb-10 text-white">Command Line Interface</h2>
        
        {/* Phase 1: Provisioning */}
        <div className="mb-20">
          <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-white/30 mb-12">Phase 01: Provisioning</h3>
          <CommandCard 
            cmd="argos init [DIRECTORY]"
            objective="Use this to establish the initial 'Known-Good' state of a project. It recursively fingerprints every asset into a cryptographically signed baseline."
            usageNote="Pro-Tip: Use '--algo sha512' for high-assurance environments requiring maximum collision resistance."
            args={[
              { flag: '--name [NAME]', desc: 'Identifier for the baseline. Allows tracking multiple versions (e.g., v1.0, v2.0).' },
              { flag: '--algo [sha256|sha512]', desc: 'Selects the content hashing algorithm (default: sha256).' },
              { flag: '--db [PATH]', desc: 'Explicitly path the SQLite baseline database for remote storage.' }
            ]}
            sample="argos init ./src --name release-v1 --algo sha512"
          />
          <CommandCard 
            cmd="argos update [DIRECTORY]"
            objective="Promote the current filesystem state to the baseline. Intended for use after authorized deployments or system updates."
            usageNote="Warning: This operation effectively 'forgets' previous drifts. Ensure all modifications are authorized before updating."
            args={[
              { flag: '--baseline [NAME]', desc: 'Specifies which baseline identifier to update.' },
              { flag: '--db [PATH]', desc: 'Path to the SQLite baseline database.' }
            ]}
            sample="argos update ./src --baseline release-v1"
          />
        </div>

        {/* Phase 2: Active Surveillance */}
        <div className="mb-20">
          <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-white/30 mb-12">Phase 02: Active Surveillance</h3>
          <CommandCard 
            cmd="argos check [DIRECTORY]"
            objective="Performs a high-speed delta analysis between the active filesystem and a stored baseline to identify unauthorized drifts."
            usageNote="Combined with '--explain', Argos uses LLM-assisted structural analysis to tell you exactly HOW a script changed."
            args={[
              { flag: '--baseline [NAME]', desc: 'Select the specific snapshot to compare against.' },
              { flag: '--explain', desc: 'Enables AI-assisted semantic analysis of modifications (Requires GROQ_API_KEY).' },
              { flag: '--output [format]', desc: 'Serialization format: terminal, json, csv, or html.' }
            ]}
            sample="argos check ./src --explain --output json"
          />
          <CommandCard 
            cmd="argos watch [DIRECTORY]"
            objective="Initiates continuous monitoring mode. Ideal for production servers where real-time detection of filesystem tampering is critical."
            usageNote="Default interval is 60 seconds. Adjust for lower latency or higher performance footprints."
            args={[
              { flag: '--interval [SECONDS]', desc: 'Frequency of recursive scans (default: 60).' },
              { flag: '--explain', desc: 'Enable real-time AI classification of detected drifts.' },
              { flag: '--db [PATH]', desc: 'Path to the SQLite baseline database.' }
            ]}
            sample="argos watch ./src --interval 30 --explain"
          />
        </div>

        {/* Phase 3: Chain Verification */}
        <div className="mb-20">
          <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-white/30 mb-12">Phase 03: Chain Verification</h3>
          <CommandCard 
            cmd="argos report"
            objective="Displays the historical audit ledger. Every detection event is recorded in a cryptographically chained log."
            args={[
              { flag: '--since [TIMESTAMP]', desc: 'Filter ledger entries by ISO timestamp (e.g., 2024-01-01).' },
              { flag: '--format [format]', desc: 'Report serialization: terminal, json, or html.' }
            ]}
            sample="argos report --since 2024-04-10"
          />
          <CommandCard 
            cmd="argos verify-chain"
            objective="Performs a full cryptographic validation of the audit ledger. Ensures that no historical monitoring events have been tampered with."
            usageNote="This is the Mathematical Proof of Audit Trail Integrity."
            args={[
              { flag: '--db [PATH]', desc: 'Path to the SQLite database containing the ledger chain.' }
            ]}
            sample="argos verify-chain --db ./audit.db"
          />
        </div>
      </section>

      <section id="classification" className="mb-24 scroll-mt-24">
        <h2 className="text-2xl font-pixelify border-b border-white/10 pb-4 mb-10 text-white">Intelligent Classification</h2>
        <SeverityCard level="CRITICAL" description="High probability of malicious intent or severe system instability.">
          <li>System Perimeter Breach: Modifications within protected directories.</li>
          <li>Executable Entropy Drift: Changes to binaries or executable scripts.</li>
          <li>Risky Logic Injections: Addition of dynamic execution calls (exec, eval).</li>
          <li>Ransomware Indicators: Entropy shifts exceeding 2.0.</li>
        </SeverityCard>
        <SeverityCard level="SUSPICIOUS" description="Unusual behavior requiring manual audit.">
          <li>Credential/Secret Access: Keywords like 'token', 'key', or 'password'.</li>
          <li>Network Capability Addition: Import of networking modules.</li>
          <li>Subtle Obfuscation: Entropy shifts between 1.0 and 2.0.</li>
        </SeverityCard>
        <SeverityCard level="ROUTINE" description="Standard maintenance or non-security refactoring.">
          <li>Documentation Updates: Changes to .md, .txt, or comment blocks.</li>
          <li>Asset Formatting: Non-functional changes (indentation, styling).</li>
        </SeverityCard>
      </section>

      <section id="fingerprinting" className="mb-24 scroll-mt-24">
         <h2 className="text-2xl font-pixelify border-b border-white/10 pb-4 mb-10 text-white">Behavioral Fingerprinting</h2>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div>
             <h4 className="text-xs font-bold uppercase tracking-widest opacity-40 mb-3">Shannon Entropy</h4>
             <p className="text-sm opacity-60 leading-relaxed">Argos measures the randomness of file data to detect encrypted payloads. 0.0-4.0 for source code/text; 6.0-8.0 for compressed/encrypted data.</p>
           </div>
           <div>
             <h4 className="text-xs font-bold uppercase tracking-widest opacity-40 mb-3">AST-Based Logic</h4>
             <p className="text-sm opacity-60 leading-relaxed">For Python assets, the ast module performs non-textual diffing, distinguishing harmless formatting from functional logic shifts.</p>
           </div>
         </div>
      </section>

      <section id="system-config" className="mb-24 scroll-mt-24">
        <h2 className="text-2xl font-pixelify border-b border-white/10 pb-4 mb-10 text-white">System Configuration</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-xs font-bold mb-4 opacity-40 uppercase tracking-widest">.argos.yml</h4>
            <Terminal title="yaml">{`algorithm: sha512
exclude_patterns:
  - "logs/*"
  - "*.tmp"
watch_interval: 30`}</Terminal>
          </div>
          <div>
            <h4 className="text-xs font-bold mb-4 opacity-40 uppercase tracking-widest">.argosignore</h4>
            <Terminal title="text">{`node_modules/
venv/
*.log`}</Terminal>
          </div>
        </div>
      </section>

      <section id="ledger" className="mb-24 scroll-mt-24">
        <h2 className="text-2xl font-pixelify border-b border-white/10 pb-4 mb-10 text-white">Audit Ledger Integrity</h2>
        <p className="text-sm opacity-60 leading-relaxed mb-6">Argos provides a mathematical guarantee of audit trail continuity. Use the <code className="text-white px-1 font-mono">verify-chain</code> command to ensure historical record integrity.</p>
      </section>

      <section id="license" className="mb-24 scroll-mt-24 border-t border-white/10 pt-12">
        <h2 className="text-2xl font-pixelify mb-6 text-white">License</h2>
        <p className="text-sm opacity-40">Distributed under the MIT License. See <code className="text-white/60">LICENSE</code> for details.</p>
      </section>

    </article>
  );
}
