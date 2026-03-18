import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Wind, Gauge } from 'lucide-react';
import { motion, useScroll, useTransform, animate, useInView } from 'motion/react';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView && ref.current) {
      animate(0, value, {
        duration: 2.5,
        ease: "easeOut",
        onUpdate: (cv) => {
          if (ref.current) ref.current.textContent = Math.round(cv).toString();
        },
      });
    }
  }, [value, isInView]);

  return <span ref={ref}>0</span>;
}

export default function Home() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [0.4, 0]);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const stats = gsap.utils.toArray('.stat-card');
    stats.forEach((stat: any, i) => {
      gsap.fromTo(stat, 
        { opacity: 0, y: 100, rotateX: -15 },
        { 
          opacity: 1, 
          y: 0, 
          rotateX: 0,
          duration: 1, 
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: stat,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

    gsap.fromTo('.intro-text',
      { opacity: 0, x: -50 },
      {
        opacity: 1, x: 0, duration: 1, ease: "power3.out",
        scrollTrigger: {
          trigger: '.intro-section',
          start: "top 75%",
        }
      }
    );

    gsap.fromTo('.intro-image',
      { opacity: 0, scale: 0.8, rotate: -5 },
      {
        opacity: 1, scale: 1, rotate: 0, duration: 1.5, ease: "elastic.out(1, 0.5)",
        scrollTrigger: {
          trigger: '.intro-section',
          start: "top 75%",
        }
      }
    );
  }, { scope: containerRef });

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  return (
    <div ref={containerRef}>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden rounded-b-[3rem] border-b-4 border-zinc-800 shadow-[0_20px_50px_rgba(0,0,0,0.8)] mx-2">
        <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=2070&auto=format&fit=crop" 
            alt="Kawasaki Ninja H2R" 
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl liquid-glass p-8 md:p-12 rounded-3xl relative"
          >
            <div className="absolute top-4 left-4 screw"></div>
            <div className="absolute top-4 right-4 screw"></div>
            <div className="absolute bottom-4 left-4 screw"></div>
            <div className="absolute bottom-4 right-4 screw"></div>

            <motion.div variants={textVariants} className="inline-flex items-center gap-3 px-4 py-2 rounded-md brushed-metal border border-zinc-700 mb-8 shadow-inner">
              <span className="led-indicator animate-pulse"></span>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-300">System Active</span>
            </motion.div>
            
            <motion.h1 variants={textVariants} className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter leading-none mb-6 drop-shadow-xl">
              Built Beyond <br />
              <span className="led-text">Belief.</span>
            </motion.h1>
            
            <motion.p variants={textVariants} className="text-xl text-zinc-300 mb-10 max-w-2xl font-medium drop-shadow-md">
              The Kawasaki Ninja H2R is a closed-course riding use only model. Experience the unprecedented power of a supercharged 998cc inline four-cylinder engine.
            </motion.p>
            
            <motion.div variants={textVariants} className="flex flex-col sm:flex-row gap-6">
              <Link 
                to="/features" 
                className="physical-button text-zinc-50 px-8 py-4 rounded-md font-black uppercase tracking-wider text-sm flex items-center justify-center gap-2 group"
              >
                <span>Initialize Sequence</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/specifications" 
                className="brushed-metal border border-zinc-600 hover:border-emerald-500/50 text-zinc-50 px-8 py-4 rounded-md font-bold uppercase tracking-wider text-sm transition-colors flex items-center justify-center shadow-lg"
              >
                <span>View Telemetry</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats (Dashboard Gauges) */}
      <section className="py-24 relative z-20 -mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Zap size={32} />, value: 310, isNumber: true, unit: "HP", label: "Maximum Power", desc: "Supercharged 998cc Engine" },
              { icon: <Wind size={32} />, value: "Carbon", isNumber: false, unit: "Fiber", label: "Aerodynamics", desc: "Downforce generating wings" },
              { icon: <Gauge size={32} />, value: 326, isNumber: true, unit: "HP", label: "With Ram Air", desc: "Unprecedented acceleration" },
            ].map((stat, i) => (
              <div 
                key={i}
                className="stat-card brushed-metal p-2 rounded-[2rem] shadow-2xl"
              >
                <div className="liquid-glass rounded-[1.5rem] p-8 relative overflow-hidden h-full flex flex-col items-center text-center">
                  <div className="absolute top-4 left-4 screw"></div>
                  <div className="absolute top-4 right-4 screw"></div>
                  <div className="absolute bottom-4 left-4 screw"></div>
                  <div className="absolute bottom-4 right-4 screw"></div>
                  
                  <motion.div 
                    initial={{ scale: 1 }}
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    className="w-24 h-24 rounded-full brushed-metal flex items-center justify-center mb-8 shadow-[inset_0_0_20px_rgba(0,0,0,1)] border-4 border-zinc-800 relative"
                  >
                    <div className="absolute inset-0 rounded-full border border-white/5"></div>
                    <div className="text-emerald-500 drop-shadow-[0_0_10px_rgba(16,185,129,0.8)]">
                      {stat.icon}
                    </div>
                  </motion.div>
                  
                  <div className="flex items-baseline gap-2 mb-4 bg-zinc-950/90 px-6 py-3 rounded-xl shadow-[inset_0_5px_15px_rgba(0,0,0,1)] border border-zinc-800 w-full justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] pointer-events-none"></div>
                    <span className="text-4xl font-mono led-text relative z-10">
                      {stat.isNumber ? <AnimatedNumber value={stat.value as number} /> : stat.value}
                    </span>
                    <span className="text-sm font-bold text-zinc-500 relative z-10">{stat.unit}</span>
                  </div>
                  
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-2 text-zinc-300">{stat.label}</h3>
                  <p className="text-zinc-500 text-xs uppercase tracking-wide">{stat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 overflow-hidden intro-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="intro-text liquid-glass p-10 rounded-3xl relative">
              <div className="absolute top-4 left-4 screw"></div>
              <div className="absolute top-4 right-4 screw"></div>
              <div className="absolute bottom-4 left-4 screw"></div>
              <div className="absolute bottom-4 right-4 screw"></div>

              <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-6 drop-shadow-md">
                The Pursuit of <br />
                <span className="led-text">Absolute Power</span>
              </h2>
              <p className="text-zinc-300 text-lg mb-6 leading-relaxed">
                The development of the Ninja H2R goes beyond the boundaries of any other Kawasaki motorcycle. The world's only supercharged production hypersport motorcycle features numerous industry-firsts and is a masterpiece of engineering.
              </p>
              <p className="text-zinc-300 text-lg mb-8 leading-relaxed">
                Created with cooperation from across the Kawasaki Heavy Industries, Ltd. (KHI) organization, the Ninja H2R demands respect and attracts the most skilled and committed riders.
              </p>
              <Link to="/gallery" className="inline-flex items-center gap-3 text-emerald-400 font-bold uppercase tracking-wide hover:text-emerald-300 transition-colors group bg-zinc-900/50 px-6 py-3 rounded-lg border border-zinc-700 hover:border-emerald-500/50">
                <span className="led-indicator"></span>
                <span>Access Visuals</span>
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
            
            <div className="intro-image brushed-metal p-4 rounded-[2.5rem] shadow-2xl relative">
              <div className="absolute top-6 left-6 screw z-20"></div>
              <div className="absolute top-6 right-6 screw z-20"></div>
              <div className="absolute bottom-6 left-6 screw z-20"></div>
              <div className="absolute bottom-6 right-6 screw z-20"></div>
              
              <div className="aspect-square md:aspect-[4/3] rounded-[2rem] overflow-hidden relative group shadow-[inset_0_0_30px_rgba(0,0,0,1)]">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                  src="https://images.unsplash.com/photo-1614165936126-2ed18e471b3b?q=80&w=2070&auto=format&fit=crop" 
                  alt="Ninja H2R Engine" 
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 border-4 border-zinc-900/50 rounded-[2rem] pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
