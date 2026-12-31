
import { motion } from 'framer-motion';

function HomeReveal({ onContinue, onBack }) {
  return (
    <section className="home-reveal">

      <motion.div
        className="home-image"
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.5, ease: 'easeOut' }}
      >
        <img
          src="/images/new-home.jpeg"
          alt="Our new residence"
        />
      </motion.div>

      <div className="home-overlay" />

      <motion.div
        className="home-content"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1.5 }}
      >
        <p className="home-eyebrow">
          A DREAM EMBRACED BY DIVINE GRACE
        </p>

        <h1>
          A Place to Call
          <span> Our Home</span>
        </h1>

        <div className="home-divider">
          <span>✦</span>
        </div>

        <p className="home-message">
          With grateful hearts, we open the doors
          of our new abode to love, happiness
          and countless blessings.
        </p>

        <div className="home-navigation">

          <button
            className="home-back"
            onClick={onBack}
          >
            <span>←</span>
            Previous
          </button>

          <button
            className="home-continue"
            onClick={onContinue}
          >
            Discover Our Invitation
            <span>→</span>
          </button>

        </div>
      </motion.div>

    </section>
  );
}

export default HomeReveal;
