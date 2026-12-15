import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

export const PageLoader: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [isLoading, setIsLoading] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsLoading(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 650);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-primary"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex items-center gap-2 font-display text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-gradient-to-r from-accent-purple to-accent-cyan" />
              <span>{PORTFOLIO_CONFIG.brandName}</span>
            </div>
            <div className="h-0.5 w-36 overflow-hidden rounded-full bg-border-subtle">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 0.65, ease: 'easeInOut' }}
                className="h-full w-full bg-gradient-to-r from-accent-purple to-accent-cyan"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
