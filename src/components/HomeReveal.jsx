
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function HomeReveal({ onContinue, onBack }) {
  const getTimeLeft = () => {
    const eventDate = new Date('2027-01-22T07:00:00+05:30');
    const difference = eventDate.getTime() - Date.now();

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        completed: true,
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      completed: false,
    };
  };

  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (number) => String(number).padStart(2, '0');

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

        {/* Countdown */}
        <motion.div
          className="home-countdown"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 1 }}
        >
          <p className="countdown-heading">
            THE CELEBRATION BEGINS IN
          </p>

          {timeLeft.completed ? (
            <h2 className="countdown-completed">
              The Celebration Has Begun!
            </h2>
          ) : (
            <div className="countdown-timer">
              <div className="countdown-unit">
                <strong>{formatNumber(timeLeft.days)}</strong>
                <span>Days</span>
              </div>

              <div className="countdown-unit">
                <strong>{formatNumber(timeLeft.hours)}</strong>
                <span>Hours</span>
              </div>

              <div className="countdown-unit">
                <strong>{formatNumber(timeLeft.minutes)}</strong>
                <span>Minutes</span>
              </div>

              <div className="countdown-unit">
                <strong>{formatNumber(timeLeft.seconds)}</strong>
                <span>Seconds</span>
              </div>
            </div>
          )}

          <p className="countdown-date">
            22 JANUARY 2027
          </p>
        </motion.div>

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
