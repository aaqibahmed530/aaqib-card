import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Gift } from 'lucide-react';

const StarBackground = () => {
  const [stars, setStars] = useState<{ id: number; top: string; left: string; size: string; delay: string; duration: string }[]>([]);

  useEffect(() => {
    const newStars = Array.from({ length: 80 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 2 + 1}px`,
      delay: `${Math.random() * 5}s`,
      duration: `${Math.random() * 3 + 2}s`,
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-forest">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.05),transparent_70%)]" />
      {stars.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            // @ts-ignore
            '--delay': star.delay,
            '--duration': star.duration,
          }}
        />
      ))}
    </div>
  );
};

export default function App() {
  const [isOpened, setIsOpened] = useState(false);

  const triggerCelebration = useCallback(() => {
    // Golden star confetti
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      // Firework effect
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#d4af37', '#f7e7ce', '#ffffff'],
        shapes: ['star'],
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#d4af37', '#f7e7ce', '#ffffff'],
        shapes: ['star'],
      });
    }, 250);

    setIsOpened(true);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-12 selection:bg-gold/30">
      <StarBackground />

      <main className="relative z-10 w-full max-w-2xl flex flex-col items-center text-center space-y-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="space-y-4"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="flex justify-center mb-6"
          >
            <Sparkles className="text-gold w-8 h-8 animate-pulse" />
          </motion.div>
          
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-shimmer leading-tight">
            Eid Mubarak,<br />
            <span className="italic">Soha</span>
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="text-champagne font-light tracking-[0.2em] uppercase text-xs md:text-sm"
          >
            May your day be as beautiful as your soul
          </motion.p>
        </motion.div>

        {/* Message Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="glass p-8 md:p-12 rounded-3xl w-full relative group"
        >
          <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-gold/40 rounded-tl-2xl" />
          <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-gold/40 rounded-br-2xl" />
          
          <div className="space-y-6">
            <Heart className="w-6 h-6 text-gold/60 mx-auto mb-4" />
            <p className="font-serif text-xl md:text-2xl leading-relaxed text-cream/90 font-light italic">
              "To the one who makes every moment feel like a celebration. May this Eid bring as much joy to your life as you bring to mine. You are my most precious gift, today and always."
            </p>
            <div className="h-px w-12 bg-gold/30 mx-auto" />
            <p className="font-sans text-sm tracking-widest uppercase text-gold/80 font-medium">
              With all my love
            </p>
          </div>
        </motion.div>

        {/* Interaction Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          className="pt-4"
        >
          <AnimatePresence mode="wait">
            {!isOpened ? (
              <motion.button
                key="open-btn"
                whileHover={{ scale: 1.05, backgroundColor: "rgba(212, 175, 55, 0.1)" }}
                whileTap={{ scale: 0.95 }}
                onClick={triggerCelebration}
                className="group relative flex items-center gap-3 px-8 py-4 rounded-full border border-gold/50 text-gold font-medium tracking-widest uppercase text-sm transition-all duration-300 hover:border-gold hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]"
              >
                <Gift className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                Open Your Gift
              </motion.button>
            ) : (
              <motion.div
                key="opened-msg"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-gold font-serif italic text-xl animate-bounce"
              >
                You are my greatest blessing ✨
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </main>

      {/* Footer Decoration */}
      <footer className="fixed bottom-8 left-0 right-0 z-10 flex justify-center opacity-30 pointer-events-none">
        <div className="flex items-center gap-4 text-[10px] tracking-[0.4em] uppercase text-champagne">
          <div className="h-px w-8 bg-gold/50" />
          Eid Al-Fitr 2024
          <div className="h-px w-8 bg-gold/50" />
        </div>
      </footer>
    </div>
  );
}
