import { motion } from 'motion/react';
import { Cpu, Wind, Shield, Settings } from 'lucide-react';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

function FeatureRow({ feature, index }: { feature: any, index: number }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(imageRef.current,
      { opacity: 0, y: 100, scale: 0.9 },
      {
        opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power3.out",
        scrollTrigger: {
          trigger: rowRef.current,
          start: "top 80%",
        }
      }
    );

    gsap.fromTo(textRef.current,
      { opacity: 0, x: index % 2 === 1 ? -100 : 100 },
      {
        opacity: 1, x: 0, duration: 1.2, ease: "power3.out",
        scrollTrigger: {
          trigger: rowRef.current,
          start: "top 80%",
        }
      }
    );
  }, { scope: rowRef });

  return (
    <div ref={rowRef} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
      <div 
        ref={imageRef}
        className="w-full lg:w-1/2 brushed-metal p-3 rounded-[2.5rem] shadow-2xl relative"
      >
        <div className="absolute top-5 left-5 screw z-20"></div>
        <div className="absolute top-5 right-5 screw z-20"></div>
        <div className="absolute bottom-5 left-5 screw z-20"></div>
        <div className="absolute bottom-5 right-5 screw z-20"></div>

        <div className="aspect-[4/3] rounded-[2rem] overflow-hidden relative group shadow-[inset_0_0_30px_rgba(0,0,0,1)] border-2 border-zinc-800">
          <motion.img 
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            src={feature.image} 
            alt={feature.title} 
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-zinc-950/20 group-hover:bg-transparent transition-colors duration-700 pointer-events-none"></div>
        </div>
      </div>
      
      <div 
        ref={textRef}
        className="w-full lg:w-1/2 liquid-glass p-10 rounded-3xl relative"
      >
        <div className="absolute top-4 left-4 screw"></div>
        <div className="absolute top-4 right-4 screw"></div>
        <div className="absolute bottom-4 left-4 screw"></div>
        <div className="absolute bottom-4 right-4 screw"></div>

        <motion.div 
          whileHover={{ rotate: 180, scale: 1.1 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="w-20 h-20 rounded-full brushed-metal flex items-center justify-center mb-8 shadow-[inset_0_0_15px_rgba(0,0,0,1)] border-4 border-zinc-800 relative"
        >
          <div className="absolute inset-0 rounded-full border border-white/5"></div>
          <div className="text-emerald-500 drop-shadow-[0_0_10px_rgba(16,185,129,0.8)]">
            {feature.icon}
          </div>
        </motion.div>
        
        <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-6 drop-shadow-md">{feature.title}</h2>
        <p className="text-lg text-zinc-300 leading-relaxed drop-shadow-sm">
          {feature.desc}
        </p>
      </div>
    </div>
  );
}

export default function Features() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const features = [
    {
      title: "Supercharged Engine",
      icon: <Settings size={28} />,
      desc: "The unprecedented power of the Ninja H2R is made possible by its supercharged engine. The supercharger was designed completely in-house with technology from Kawasaki's Gas Turbine & Machinery Company, Aerospace Company and Corporate Technology Division.",
      image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Aerodynamics",
      icon: <Wind size={28} />,
      desc: "The carbon-fiber upper and lower wings add massive downforce for high-speed stability. The aerodynamic design was created with assistance from Kawasaki's Aerospace Company.",
      image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Advanced Electronics",
      icon: <Cpu size={28} />,
      desc: "Equipped with a highly sophisticated electronics package including Kawasaki Cornering Management Function (KCMF), Kawasaki Traction Control (KTRC), Kawasaki Launch Control Mode (KLCM), and Kawasaki Engine Brake Control (KEBC).",
      image: "https://images.unsplash.com/photo-1591378603223-e15b45a81640?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Trellis Frame",
      icon: <Shield size={28} />,
      desc: "The innovative trellis frame provides the strength to harness the incredible power of the supercharged engine while offering the balanced flex needed for high-speed stability and nimble handling.",
      image: "https://images.unsplash.com/photo-1614165936126-2ed18e471b3b?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  useGSAP(() => {
    gsap.fromTo('.header-content',
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="pt-12 pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="header-content text-center mb-32 liquid-glass p-12 rounded-3xl relative">
          <div className="absolute top-6 left-6 screw"></div>
          <div className="absolute top-6 right-6 screw"></div>
          <div className="absolute bottom-6 left-6 screw"></div>
          <div className="absolute bottom-6 right-6 screw"></div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter mb-6 drop-shadow-lg"
          >
            Engineering <span className="led-text">Marvels</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl text-zinc-300 max-w-3xl mx-auto drop-shadow-md"
          >
            Discover the groundbreaking technologies that make the Ninja H2R the most powerful production motorcycle ever built.
          </motion.p>
        </div>

        <div className="space-y-40">
          {features.map((feature, index) => (
            <FeatureRow key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
