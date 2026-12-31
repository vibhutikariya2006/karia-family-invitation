
import { motion } from 'framer-motion';

function Opening({ onEnter }) {
  return (
    <section className="opening">

      <div className="opening-glow" />

      <motion.div
        className="opening-content"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      >
        <motion.p
          className="opening-blessing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          ॥ श्री गणेशाय नमः ॥
        </motion.p>

        <motion.div
          className="krishna-image-wrapper"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
        >
          <img
            src="/images/krishna.png"
            alt="Divine Lord Krishna"
            className="krishna-image"
          />
        </motion.div>

        <motion.p
          className="opening-subtitle"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          With the blessings of the Almighty
        </motion.p>

        <motion.h1
          className="opening-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 1.2 }}
        >
          A Divine Beginning
        </motion.h1>

        <motion.p
          className="opening-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.1, duration: 1 }}
        >
          A new home, a new journey, and countless blessings.
        </motion.p>

        <motion.button
          className="enter-button"
          onClick={onEnter}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
        >
          Enter Invitation
          <span>✦</span>
        </motion.button>

      </motion.div>

      <div className="opening-bottom">
        A CELEBRATION OF HOME • LOVE • DIVINE GRACE
      </div>

    </section>
  );
}

export default Opening;
