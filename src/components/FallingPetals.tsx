import React, { useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface PetalSpec {
  id: number;
  leftPercent: number;
  size: number;
  delay: number;
  duration: number;
  swayX: number;
  rotateStart: number;
  rotateEnd: number;
  type: 'rose' | 'lotus';
}

export const FallingPetals: React.FC<{ active: boolean }> = ({ active }) => {
  const prefersReducedMotion = useReducedMotion();

  const petals = useMemo<PetalSpec[]>(
    () =>
      Array.from({ length: 28 }).map((_, idx) => ({
        id: idx,
        leftPercent: 4 + ((idx * 17) % 92),
        size: 16 + ((idx * 7) % 12),
        delay: (idx % 9) * 0.24,
        duration: 4.2 + (idx % 5) * 0.55,
        swayX: (idx % 2 === 0 ? 1 : -1) * (18 + (idx % 4) * 10),
        rotateStart: (idx * 35) % 360,
        rotateEnd: ((idx * 35) % 360) + (idx % 2 === 0 ? 220 : -220),
        type: idx % 3 === 0 ? 'lotus' : 'rose',
      })),
    []
  );

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {active && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
        >
          {petals.map((p) => (
            <motion.div
              key={p.id}
              initial={{
                y: -40,
                x: 0,
                opacity: 0,
                rotate: p.rotateStart,
              }}
              animate={{
                y: '108vh',
                x: [0, p.swayX, -p.swayX * 0.65, p.swayX * 0.4],
                opacity: [0, 0.92, 0.88, 0],
                rotate: p.rotateEnd,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: 'easeInOut',
              }}
              style={{
                position: 'fixed',
                top: 0,
                left: `${p.leftPercent}%`,
                width: p.size,
                height: p.size,
              }}
            >
              {p.type === 'rose' ? (
                <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
                  <path
                    d="M12 2C17.5 4.5 21 10.5 18.5 16.5C16.2 21.8 9.2 22.4 5.8 18.2C2.2 13.6 5.4 5.2 12 2Z"
                    fill="#8E243B"
                    fillOpacity="0.82"
                    stroke="#53111E"
                    strokeWidth="0.6"
                  />
                  <path
                    d="M12 4.5C14.5 8 14.5 13 11.5 17.5"
                    stroke="#E8BCC4"
                    strokeWidth="0.5"
                    strokeOpacity="0.5"
                  />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
                  <path
                    d="M12 2C16.5 6.8 17.5 14 12 21.5C6.5 14 7.5 6.8 12 2Z"
                    fill="#DF9AA6"
                    fillOpacity="0.86"
                    stroke="#8E243B"
                    strokeWidth="0.6"
                  />
                </svg>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </AnimatePresence>
  );
};
