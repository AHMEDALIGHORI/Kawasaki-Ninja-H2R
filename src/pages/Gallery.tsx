import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Grid, GalleryHorizontalEnd } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const categories = ["All", "Track", "Details", "Studio"];

const images = [
  { id: 1, src: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=2070&auto=format&fit=crop", category: "Studio", title: "Carbon Fiber Fairing" },
  { id: 2, src: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=2070&auto=format&fit=crop", category: "Track", title: "High Speed Cornering" },
  { id: 3, src: "https://images.unsplash.com/photo-1558981359-219d6364c9c8?q=80&w=2070&auto=format&fit=crop", category: "Details", title: "Supercharger Intake" },
  { id: 4, src: "https://images.unsplash.com/photo-1591378603223-e15b45a81640?q=80&w=2070&auto=format&fit=crop", category: "Studio", title: "Aggressive Profile" },
  { id: 5, src: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=2070&auto=format&fit=crop", category: "Track", title: "Aerodynamic Downforce" },
  { id: 6, src: "https://images.unsplash.com/photo-1558981852-426c6c22a060?q=80&w=2070&auto=format&fit=crop", category: "Details", title: "Trellis Frame" },
  { id: 7, src: "https://images.unsplash.com/photo-1558981001-1995369a39cd?q=80&w=2070&auto=format&fit=crop", category: "Track", title: "Apex Predator" },
  { id: 8, src: "https://images.unsplash.com/photo-1558980664-10e7170b5df9?q=80&w=2070&auto=format&fit=crop", category: "Details", title: "Brembo Brakes" },
  { id: 9, src: "https://images.unsplash.com/photo-1558980394-0a06c4631733?q=80&w=2070&auto=format&fit=crop", category: "Studio", title: "Mirror Coated Black" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImageId, setSelectedImageId] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "carousel">("carousel");
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredImages = images.filter(img => activeCategory === "All" || img.category === activeCategory);
  const selectedImage = images.find(img => img.id === selectedImageId);

  useGSAP(() => {
    gsap.fromTo('.header-content',
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    if (viewMode === 'grid') {
      const gridItems = gsap.utils.toArray('.grid-item');
      gridItems.forEach((item: any, i) => {
        gsap.fromTo(item,
          { opacity: 0, y: 50, scale: 0.9 },
          {
            opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
            }
          }
        );
      });
    }
  }, { scope: containerRef, dependencies: [viewMode, activeCategory] });

  // Reset carousel index when category changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [activeCategory]);

  // Handle escape key for lightbox and arrow keys for carousel
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageId !== null) {
        if (e.key === 'Escape') setSelectedImageId(null);
        if (e.key === 'ArrowRight') handleNext(e as any);
        if (e.key === 'ArrowLeft') handlePrev(e as any);
      } else if (viewMode === 'carousel') {
        if (e.key === 'ArrowRight') handleNextCarousel();
        if (e.key === 'ArrowLeft') handlePrevCarousel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageId, viewMode, filteredImages.length]);

  const handleNext = (e: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedImageId === null) return;
    const currentIdx = filteredImages.findIndex(img => img.id === selectedImageId);
    const nextIndex = (currentIdx + 1) % filteredImages.length;
    setSelectedImageId(filteredImages[nextIndex].id);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedImageId === null) return;
    const currentIdx = filteredImages.findIndex(img => img.id === selectedImageId);
    const prevIndex = (currentIdx - 1 + filteredImages.length) % filteredImages.length;
    setSelectedImageId(filteredImages[prevIndex].id);
  };

  const handleNextCarousel = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredImages.length);
  };

  const handlePrevCarousel = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  return (
    <div ref={containerRef} className="pt-12 pb-24 min-h-screen flex flex-col">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-grow">
        <div className="header-content text-center mb-12 liquid-glass p-10 rounded-3xl relative">
          <div className="absolute top-4 left-4 screw"></div>
          <div className="absolute top-4 right-4 screw"></div>
          <div className="absolute bottom-4 left-4 screw"></div>
          <div className="absolute bottom-4 right-4 screw"></div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter mb-6 drop-shadow-md"
          >
            Visual <span className="led-text">Excellence</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-zinc-300 max-w-2xl mx-auto drop-shadow-sm"
          >
            A closer look at the carbon-fiber bodywork and aggressive styling.
          </motion.p>
        </div>

        {/* Controls Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12"
        >
          {/* Filter Controls */}
          <div 
            className="flex flex-wrap justify-center gap-3 bg-zinc-900/80 p-2 rounded-2xl border border-zinc-800 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]"
            role="group"
            aria-label="Image category filters"
          >
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all ${
                  activeCategory === category
                    ? 'physical-button text-zinc-50 shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                    : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200 shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] border border-zinc-700/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* View Mode Toggle */}
          <div 
            className="flex bg-zinc-900/80 p-1.5 rounded-2xl border border-zinc-800 shadow-[inset_0_0_10px_rgba(0,0,0,0.8)]"
            role="group"
            aria-label="View mode toggle"
          >
            <button
              onClick={() => setViewMode("carousel")}
              aria-pressed={viewMode === "carousel"}
              aria-label="Switch to Carousel View"
              className={`p-2.5 rounded-xl transition-all flex items-center gap-2 ${
                viewMode === "carousel"
                  ? 'bg-emerald-600 text-white shadow-[0_0_10px_rgba(16,185,129,0.5)]'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
              title="Carousel View"
            >
              <GalleryHorizontalEnd className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              aria-label="Switch to Grid View"
              className={`p-2.5 rounded-xl transition-all flex items-center gap-2 ${
                viewMode === "grid"
                  ? 'bg-emerald-600 text-white shadow-[0_0_10px_rgba(16,185,129,0.5)]'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
              title="Grid View"
            >
              <Grid className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        {/* Dynamic View Content */}
        <AnimatePresence mode="wait">
          {viewMode === "carousel" ? (
            <motion.div
              key="carousel-view"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-5xl mx-auto"
            >
              {/* Main Carousel Image */}
              <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-[2rem] overflow-hidden brushed-metal p-2 shadow-2xl group">
                <div className="relative w-full h-full rounded-2xl overflow-hidden liquid-glass border-t border-white/20 bg-zinc-950">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentIndex}
                      src={filteredImages[currentIndex]?.src}
                      alt={filteredImages[currentIndex]?.title}
                      initial={{ opacity: 0, filter: "blur(10px)", scale: 1.05 }}
                      animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                      exit={{ opacity: 0, filter: "blur(10px)", scale: 0.95 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </AnimatePresence>
                  
                  {/* Carousel Controls */}
                  <button 
                    onClick={handlePrevCarousel}
                    aria-label="Previous image"
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-zinc-950/60 text-white hover:bg-emerald-600 border border-white/10 backdrop-blur-md transition-all z-10 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 focus:opacity-100 focus:translate-x-0"
                  >
                    <ChevronLeft className="w-6 h-6" aria-hidden="true" />
                  </button>
                  <button 
                    onClick={handleNextCarousel}
                    aria-label="Next image"
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-zinc-950/60 text-white hover:bg-emerald-600 border border-white/10 backdrop-blur-md transition-all z-10 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 focus:opacity-100 focus:translate-x-0"
                  >
                    <ChevronRight className="w-6 h-6" aria-hidden="true" />
                  </button>

                  {/* Info Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent">
                    <motion.div
                      key={`info-${currentIndex}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981] animate-pulse"></span>
                        <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">{filteredImages[currentIndex]?.category}</span>
                      </div>
                      <h2 className="text-3xl md:text-5xl font-black text-white uppercase italic tracking-tight drop-shadow-lg">
                        {filteredImages[currentIndex]?.title}
                      </h2>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Thumbnail Strip */}
              <div 
                className="mt-6 flex gap-3 overflow-x-auto pb-4 scrollbar-hide snap-x px-2"
                role="tablist"
                aria-label="Image thumbnails"
              >
                {filteredImages.map((img, idx) => (
                  <button 
                    key={img.id}
                    role="tab"
                    aria-selected={currentIndex === idx}
                    aria-label={`View ${img.title}`}
                    onClick={() => setCurrentIndex(idx)}
                    className={`relative flex-shrink-0 w-24 h-16 md:w-32 md:h-20 rounded-xl overflow-hidden border-2 transition-all snap-center focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-zinc-950 ${
                      currentIndex === idx 
                        ? 'border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.4)] scale-105 z-10' 
                        : 'border-zinc-800 opacity-50 hover:opacity-100 hover:border-zinc-600'
                    }`}
                  >
                    <img src={img.src} alt="Thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    {currentIndex === idx && (
                      <div className="absolute inset-0 bg-emerald-500/20 mix-blend-overlay"></div>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <div 
              key="grid-view"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredImages.map((img) => (
                  <motion.div
                    layout
                    key={img.id}
                    layoutId={`gallery-image-${img.id}`}
                    role="button"
                    tabIndex={0}
                    aria-label={`View ${img.title} in fullscreen`}
                    onClick={() => setSelectedImageId(img.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedImageId(img.id);
                      }
                    }}
                    whileHover={{ y: -10, zIndex: 10 }}
                    className="grid-item brushed-metal p-3 rounded-3xl shadow-2xl cursor-pointer group focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-4 focus:ring-offset-zinc-950"
                  >
                    <div className="liquid-glass rounded-2xl overflow-hidden relative h-64 border-t border-white/20">
                      <div className="absolute top-3 left-3 screw z-20"></div>
                      <div className="absolute top-3 right-3 screw z-20"></div>
                      <div className="absolute bottom-3 left-3 screw z-20"></div>
                      <div className="absolute bottom-3 right-3 screw z-20"></div>
                      
                      <motion.img 
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        src={img.src} 
                        alt={img.title} 
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest mb-1 block">{img.category}</span>
                          <h3 className="text-lg font-bold text-zinc-100 uppercase tracking-wide flex items-center justify-between">
                            {img.title}
                            <Maximize2 className="w-5 h-5 text-zinc-400" />
                          </h3>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Lightbox Modal (Only used in Grid view) */}
      <AnimatePresence>
        {selectedImageId && selectedImage && viewMode === "grid" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImageId(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-zinc-950/95 backdrop-blur-xl"
          >
            {/* Close Button */}
            <button 
              onClick={() => setSelectedImageId(null)}
              aria-label="Close lightbox"
              className="absolute top-6 right-6 z-50 p-3 rounded-full bg-zinc-900/80 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-700 transition-all shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>

            {/* Navigation Controls */}
            <button 
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-4 sm:left-8 z-50 p-4 rounded-full bg-zinc-900/80 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-700 transition-all shadow-lg hidden sm:block focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <ChevronLeft className="w-8 h-8" aria-hidden="true" />
            </button>
            <button 
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-4 sm:right-8 z-50 p-4 rounded-full bg-zinc-900/80 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-700 transition-all shadow-lg hidden sm:block focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <ChevronRight className="w-8 h-8" aria-hidden="true" />
            </button>

            {/* Main Image Container */}
            <motion.div 
              layoutId={`gallery-image-${selectedImage.id}`}
              className="relative w-full max-w-6xl max-h-[85vh] brushed-metal p-2 sm:p-4 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.8)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden liquid-glass border-t border-white/20">
                <img 
                  src={selectedImage.src} 
                  alt={selectedImage.title}
                  className="w-full h-full object-contain max-h-[80vh]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Image Info Overlay */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981] animate-pulse"></span>
                    <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">{selectedImage.category}</span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-black uppercase italic tracking-tight text-white drop-shadow-md">
                    {selectedImage.title}
                  </h2>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
