
import { motion } from 'framer-motion';
import { Heart, Sparkles, ArrowLeft } from 'lucide-react';
import './ThankYou.css';

function ThankYou({ attendance, onBack }) {
  const isAttending = attendance === 'yes';

  return (
    <section className="thank-you-section">
      <motion.div
        className="thank-you-card"
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <motion.div
          className="thank-you-symbol"
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <Heart size={32} />
        </motion.div>

        <motion.p
          className="thank-you-blessing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
        >
          ॥ जय श्री कृष्ण ॥
        </motion.p>

        <motion.div
          className="thank-you-divider"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          ✦
        </motion.div>

        <motion.p
          className="thank-you-subtitle"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          WITH HEARTS FULL OF GRATITUDE
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 1 }}
        >
          Thank You!
        </motion.h1>

        <motion.div
          className="thank-you-message"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 1 }}
        >
          {isAttending ? (
            <>
              <p>
                Your love, blessings and presence will make
                our special occasion even more memorable.
              </p>
              <p>
                We eagerly look forward to welcoming you and
                celebrating this beautiful milestone together!
              </p>
            </>
          ) : (
            <>
              <p>
                Though you won't be able to join us,
                your love, blessings and good wishes
                will always be cherished.
              </p>
              <p>
                You will be missed, and we hope to
                celebrate together on another occasion.
              </p>
            </>
          )}
        </motion.div>

        <motion.div
          className="thank-you-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
        >
          <Sparkles size={19} />
          <p>With love, gratitude & warm regards</p>
          <h3>Deveshbhai Karia & Family</h3>
          <span>✦</span>
        </motion.div>

        <motion.button
          className="thank-you-back"
          onClick={onBack}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <ArrowLeft size={17} />
          Revisit Invitation
        </motion.button>
      </motion.div>
    </section>
  );
}

export default ThankYou;
