import Hero from '@/components/Hero';
import PixelSnow from '@/components/PixelSnow';

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-mesh">
      {/* Background Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <PixelSnow 
          color="#ffffff"
          flakeSize={0.015}
          minFlakeSize={1.5}
          pixelResolution={180}
          speed={0.8}
          density={0.4}
          direction={125}
          brightness={0.8}
          variant="snowflake"
        />
      </div>

      {/* Content Layer */}
      <Hero />

      {/* Footer / Credits Overlay */}
      <div className="absolute bottom-6 right-6 z-20 text-xs tracking-widest uppercase text-white/20 font-mono">
        made with &lt;3 by z35tyyyy
      </div>

    </main>
  );
}
