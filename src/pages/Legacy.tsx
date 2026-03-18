import { motion } from 'motion/react';
import { Wrench, History, Trophy, User } from 'lucide-react';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function Legacy() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo('.header-content',
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    const sections = gsap.utils.toArray('section');
    sections.forEach((section: any, i) => {
      const text = section.querySelector('.text-content');
      const image = section.querySelector('.image-content');
      
      const isEven = i % 2 === 0;

      gsap.fromTo(text,
        { opacity: 0, x: isEven ? -100 : 100 },
        {
          opacity: 1, x: 0, duration: 1.2, ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
          }
        }
      );

      gsap.fromTo(image,
        { opacity: 0, x: isEven ? 100 : -100, scale: 0.9 },
        {
          opacity: 1, x: 0, scale: 1, duration: 1.2, ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
          }
        }
      );
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="header-content text-center mb-16 liquid-glass p-10 rounded-3xl relative">
        <div className="absolute top-4 left-4 screw"></div>
        <div className="absolute top-4 right-4 screw"></div>
        <div className="absolute bottom-4 left-4 screw"></div>
        <div className="absolute bottom-4 right-4 screw"></div>

        <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter mb-4 drop-shadow-lg">
          THE <span className="text-emerald-500">LEGACY</span>
        </h1>
        <p className="text-xl text-zinc-400 max-w-3xl mx-auto font-medium">
          Beyond engineering. A testament to human pursuit of absolute performance.
        </p>
      </div>

      <div className="space-y-24">
        {/* History Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-content space-y-6 liquid-glass p-8 rounded-3xl relative">
            <div className="absolute top-4 left-4 screw"></div>
            <div className="absolute top-4 right-4 screw"></div>
            <div className="absolute bottom-4 left-4 screw"></div>
            <div className="absolute bottom-4 right-4 screw"></div>

            <div className="flex items-center gap-4 text-emerald-500 mb-4">
              <History size={32} />
              <h2 className="text-3xl font-black uppercase tracking-wider text-zinc-50">The Genesis</h2>
            </div>
            <p className="text-zinc-300 text-lg leading-relaxed">
              The Kawasaki Ninja H2R was conceived from a desire to create a motorcycle that would offer an acceleration experience unlike anything else. It wasn't just about building a fast bike; it was about showcasing the collective technological prowess of Kawasaki Heavy Industries (KHI).
            </p>
            <p className="text-zinc-300 text-lg leading-relaxed">
              Drawing expertise from their aerospace, gas turbine, and corporate technology divisions, the H2R was born as a track-only hyperbike, breaking conventions and setting new benchmarks in the motorcycle industry.
            </p>
          </div>
          <div className="image-content relative h-[400px] rounded-[2.5rem] overflow-hidden border-2 border-zinc-800 shadow-2xl brushed-metal p-3">
            <div className="absolute top-5 left-5 screw z-20"></div>
            <div className="absolute top-5 right-5 screw z-20"></div>
            <div className="absolute bottom-5 left-5 screw z-20"></div>
            <div className="absolute bottom-5 right-5 screw z-20"></div>
            <div className="w-full h-full rounded-[2rem] overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=2070&auto=format&fit=crop" 
                alt="History of H2R" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
            </div>
          </div>
        </section>

        {/* How it's made Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="image-content relative h-[400px] rounded-[2.5rem] overflow-hidden border-2 border-zinc-800 shadow-2xl brushed-metal p-3 order-2 lg:order-1">
            <div className="absolute top-5 left-5 screw z-20"></div>
            <div className="absolute top-5 right-5 screw z-20"></div>
            <div className="absolute bottom-5 left-5 screw z-20"></div>
            <div className="absolute bottom-5 right-5 screw z-20"></div>
            <div className="w-full h-full rounded-[2rem] overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" 
                alt="Engineering and Manufacturing" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
            </div>
          </div>
          <div className="text-content space-y-6 liquid-glass p-8 rounded-3xl relative order-1 lg:order-2">
            <div className="absolute top-4 left-4 screw"></div>
            <div className="absolute top-4 right-4 screw"></div>
            <div className="absolute bottom-4 left-4 screw"></div>
            <div className="absolute bottom-4 right-4 screw"></div>

            <div className="flex items-center gap-4 text-emerald-500 mb-4">
              <Wrench size={32} />
              <h2 className="text-3xl font-black uppercase tracking-wider text-zinc-50">Craftsmanship</h2>
            </div>
            <p className="text-zinc-300 text-lg leading-relaxed">
              The manufacturing of the H2R is a blend of automated precision and meticulous hand-craftsmanship. The supercharger, the heart of the beast, was designed entirely in-house, machined from forged aluminum to tolerances measured in microns.
            </p>
            <p className="text-zinc-300 text-lg leading-relaxed">
              The carbon-fiber wings and fairings are crafted by Kawasaki's Aerospace Company, ensuring aerodynamic perfection. The mirror-coated black paint contains actual silver, creating a finish that looks like liquid metal, applied by master painters.
            </p>
          </div>
        </section>

        {/* The Creator / Owner Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-content space-y-6 liquid-glass p-8 rounded-3xl relative">
            <div className="absolute top-4 left-4 screw"></div>
            <div className="absolute top-4 right-4 screw"></div>
            <div className="absolute bottom-4 left-4 screw"></div>
            <div className="absolute bottom-4 right-4 screw"></div>

            <div className="flex items-center gap-4 text-emerald-500 mb-4">
              <User size={32} />
              <h2 className="text-3xl font-black uppercase tracking-wider text-zinc-50">The Visionaries</h2>
            </div>
            <p className="text-zinc-300 text-lg leading-relaxed">
              While owned by a select few elite riders around the world, the true "owners" of the H2R's soul are the engineers and test riders who pushed the limits of physics. Project leaders like Satoaki Ichi envisioned a machine that refused to compromise.
            </p>
            <p className="text-zinc-300 text-lg leading-relaxed">
              Every owner of an H2R becomes part of an exclusive brotherhood, custodians of a machine that represents the pinnacle of internal combustion performance before the electric era.
            </p>
          </div>
          <div className="image-content relative h-[400px] rounded-[2.5rem] overflow-hidden border-2 border-zinc-800 shadow-2xl brushed-metal p-3">
            <div className="absolute top-5 left-5 screw z-20"></div>
            <div className="absolute top-5 right-5 screw z-20"></div>
            <div className="absolute bottom-5 left-5 screw z-20"></div>
            <div className="absolute bottom-5 right-5 screw z-20"></div>
            <div className="w-full h-full rounded-[2rem] overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?q=80&w=2070&auto=format&fit=crop" 
                alt="The Rider" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
            </div>
          </div>
        </section>

        {/* Legacy Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="image-content relative h-[400px] rounded-[2.5rem] overflow-hidden border-2 border-zinc-800 shadow-2xl brushed-metal p-3 order-2 lg:order-1">
            <div className="absolute top-5 left-5 screw z-20"></div>
            <div className="absolute top-5 right-5 screw z-20"></div>
            <div className="absolute bottom-5 left-5 screw z-20"></div>
            <div className="absolute bottom-5 right-5 screw z-20"></div>
            <div className="w-full h-full rounded-[2rem] overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=2070&auto=format&fit=crop" 
                alt="Legacy and Impact" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
            </div>
          </div>
          <div className="text-content space-y-6 liquid-glass p-8 rounded-3xl relative order-1 lg:order-2">
            <div className="absolute top-4 left-4 screw"></div>
            <div className="absolute top-4 right-4 screw"></div>
            <div className="absolute bottom-4 left-4 screw"></div>
            <div className="absolute bottom-4 right-4 screw"></div>

            <div className="flex items-center gap-4 text-emerald-500 mb-4">
              <Trophy size={32} />
              <h2 className="text-3xl font-black uppercase tracking-wider text-zinc-50">The Impact</h2>
            </div>
            <p className="text-zinc-300 text-lg leading-relaxed">
              The H2R's legacy is cemented in history. It holds the record for the fastest production motorcycle, famously reaching 400 km/h (250 mph) in just 26 seconds on the Osman Gazi Bridge in Turkey, piloted by Kenan Sofuoğlu.
            </p>
            <p className="text-zinc-300 text-lg leading-relaxed">
              It forced the industry to rethink aerodynamics, introducing winglets that are now standard on MotoGP bikes and flagship superbikes. The H2R isn't just a motorcycle; it's a monument to speed.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
