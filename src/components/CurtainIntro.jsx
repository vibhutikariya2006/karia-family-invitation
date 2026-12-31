
import { useEffect } from 'react';
import { motion } from 'framer-motion';

function CurtainIntro({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const curtainTransition = {
    delay: 0.3,
    duration: 2.8,
    ease: [0.76, 0, 0.24, 1],
  };

  return (
    <div className="curtain-intro">

      {/* Golden illumination behind the curtains */}
      <motion.div
        className="curtain-glow"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 2 }}
      />

      {/* Left velvet curtain */}
      <motion.div
        className="velvet-curtain curtain-left"
        initial={{ x: '0%' }}
        animate={{ x: '-100%' }}
        transition={curtainTransition}
      />

      {/* Right velvet curtain */}
      <motion.div
        className="velvet-curtain curtain-right"
        initial={{ x: '0%' }}
        animate={{ x: '100%' }}
        transition={curtainTransition}
      />

      {/* Decorative golden centre line */}
      <motion.div
        className="curtain-centre-line"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      />

    </div>
  );
}

export default CurtainIntro;
