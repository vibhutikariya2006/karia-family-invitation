import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Send, ArrowLeft, CheckCircle } from 'lucide-react';
import './RSVP.css';

const SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzqagOo3RbifYMMAeZik__xWBZSdl1NTAzIs_lWerrNGjRyL9u4mMUlC3uf54VEKv6ZHg/exec';

function RSVP({ onBack, onSuccess }) {
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState('yes');
  const [guests, setGuests] = useState('');
  const [wishes, setWishes] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState('');
  const [error, setError] = useState('');

  const sendRSVP = async (e) => {
    e.preventDefault();

    setToast('');
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }

    if (
      attendance === 'yes' &&
      guests !== '' &&
      (!Number.isInteger(Number(guests)) ||
        Number(guests) < 1 ||
        Number(guests) > 50)
    ) {
      setError('Please enter a guest count between 1 and 50.');
      return;
    }

    const formData = {
      name: name.trim(),
      attendance,
      guests: attendance === 'yes' ? guests : '',
      wishes: wishes.trim(),
    };

    try {
      setLoading(true);

      const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        redirect: 'follow',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.message || 'Unable to submit RSVP.');
      }

      if (!result.success) {
  throw new Error(result.message || 'Unable to submit RSVP.');
}

onSuccess(attendance);
    } catch (err) {
      console.error('RSVP submission error:', err);
      setError(
        'We could not submit your RSVP. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rsvp-section">
      <motion.div
        className="rsvp-container"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="rsvp-icon">
          <Heart size={28} />
        </div>

        <p className="rsvp-subtitle">
          YOUR PRESENCE MEANS THE WORLD
        </p>

        <h1>Kindly Respond</h1>

        <p className="rsvp-description">
          We would be delighted to celebrate this special occasion
          with you. Kindly confirm your presence.
        </p>

        {toast && (
          <div className="rsvp-toast success">
            <CheckCircle size={20} />
            <span>{toast}</span>
          </div>
        )}

        {error && (
          <div className="rsvp-toast error">
            {error}
          </div>
        )}

        <form onSubmit={sendRSVP}>
          <label>Your Name / Family Name</label>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Will you be joining us?</label>

          <div className="attendance-options">
            <button
              type="button"
              className={attendance === 'yes' ? 'selected' : ''}
              onClick={() => setAttendance('yes')}
            >
              Joyfully Accepting
            </button>

            <button
              type="button"
              className={attendance === 'no' ? 'selected' : ''}
              onClick={() => setAttendance('no')}
            >
              Unable to Attend
            </button>
          </div>

          {attendance === 'yes' && (
            <>
              <label>Number of Guests (Optional)</label>

              <input
                type="number"
                min="1"
                max="50"
                placeholder="Enter number of guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              />
            </>
          )}

          <label>Your Wishes & Blessings (Optional)</label>

          <textarea
            rows="4"
            placeholder="Share your heartfelt wishes..."
            value={wishes}
            onChange={(e) => setWishes(e.target.value)}
          />

          <button
            type="submit"
            className="rsvp-submit"
            disabled={loading}
          >
            <Send size={19} />
            {loading ? 'Submitting...' : 'Submit RSVP'}
          </button>
        </form>

        <div className="rsvp-navigation">
          <button
            type="button"
            className="rsvp-back"
            onClick={onBack}
          >
            <ArrowLeft size={18} />
            Previous
          </button>
        </div>

        <p className="rsvp-footer">
          With love, gratitude & warm regards
          <br />
          <strong>Deveshbhai Karia & Family</strong>
        </p>
      </motion.div>
    </section>
  );
}

export default RSVP;