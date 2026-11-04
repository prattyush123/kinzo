import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface ConfettiCelebrationProps {
  trigger: boolean;
  message?: string;
}

export function ConfettiCelebration({ trigger, message = 'Amazing!' }: ConfettiCelebrationProps) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; color: string; delay: number }>>([]);

  useEffect(() => {
    if (trigger) {
      const colors = ['#5EB8F5', '#A8E6CF', '#FFD97D', '#FF6B6B'];
      const newParticles = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 0.5,
      }));
      setParticles(newParticles);

      // Clear particles after animation
      setTimeout(() => setParticles([]), 3000);
    }
  }, [trigger]);

  if (!trigger || particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {/* Confetti Particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{
            x: `${particle.x}vw`,
            y: '-10vh',
            opacity: 1,
            scale: 0,
            rotate: 0,
          }}
          animate={{
            y: '110vh',
            opacity: [1, 1, 0],
            scale: [0, 1, 0.5],
            rotate: [0, 360, 720],
          }}
          transition={{
            duration: 2.5,
            delay: particle.delay,
            ease: 'easeOut',
          }}
          style={{
            position: 'absolute',
            width: '12px',
            height: '12px',
            backgroundColor: particle.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }}
        />
      ))}

      {/* Success Message */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.2, 1], opacity: [0, 1, 0] }}
        transition={{ duration: 2, times: [0, 0.3, 1] }}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
      >
        <div className="bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] text-white px-8 py-4 rounded-[20px] shadow-2xl">
          <h2 className="text-center">{message}</h2>
          <p className="text-sm text-center mt-2 opacity-90">Keep up the great work! 🎉</p>
        </div>
      </motion.div>
    </div>
  );
}
