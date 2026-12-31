
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, MapPin, Clock, Navigation } from 'lucide-react';

const events = [
  {
    type: 'MORNING CELEBRATION',
    title: 'Nav Chandi Yagna',
    date: 'Friday, 22 January 2027',
    time: '7:00 AM onwards',
    extra: 'Purnahuti at 12:30 PM',
    venue: 'Hari Sadan',
    address:
      'Plot 289–292, Sanjay Vatika, Street 4, Neel City Campus, near Saurashtra University Road, Rajkot, Gujarat, India',
    mapUrl: 'https://maps.app.goo.gl/ZWxPzv1uwZRd7gym8',
  },
  {
    type: 'EVENING CELEBRATION',
    title: 'Maha Prasad & Shrinathji Ni Jhanki',
    date: 'Friday, 22 January 2027',
    time: 'Maha Prasad: 7:00 PM – 9:00 PM',
    extra: 'Shrinathji Ni Jhanki: 9:00 PM onwards',
    venue: 'Raaga Party Lawns',
    address:
      'Near Arjun School, Nyari Dam Road, Vajdi, Kalavad Road, Rajkot 360005, Gujarat, India',
    mapUrl: 'https://maps.app.goo.gl/ugU9aEBci22jnPN36',
  },
];

function EventDetails({ onContinue, onBack }) {
  return (
    <section className="event-details">

      <motion.div
        className="event-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p>JOIN US IN OUR CELEBRATION</p>

        <h1>Celebrations & Gatherings</h1>

        <span>✦</span>

        <p className="event-intro">
          Two beautiful occasions, one memorable day,
          filled with devotion, gratitude and togetherness.
        </p>
      </motion.div>

      <div className="event-grid">
        {events.map((event, index) => (
          <motion.article
            className="event-card"
            key={event.type}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
          >
            <p className="event-type">{event.type}</p>

            <h2>{event.title}</h2>

            <div className="event-divider">✦</div>

            <p className="event-date">{event.date}</p>

            <div className="event-info">
              <Clock size={19} />
              <span>{event.time}</span>
            </div>

            <p className="event-extra">{event.extra}</p>

            <div className="event-info venue-info">
              <MapPin size={20} />
              <div>
                <strong>{event.venue}</strong>
                <p>{event.address}</p>
              </div>
            </div>

            <a
              href={event.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="map-button"
              aria-label={`Open directions to ${event.venue}`}
            >
              <Navigation size={18} />
              Get Directions
            </a>

          </motion.article>
        ))}
      </div>

      {/* No Gifts Message */}
      <motion.div
        className="event-gift-message"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span>✦</span>

        <h3>A Gentle Note</h3>

        <p>
          Your presence and blessings are the greatest gifts
          we could ever ask for. We humbly request no gifts —
          your love and good wishes are more than enough.
        </p>

        <span>✦</span>
      </motion.div>

      {/* Navigation */}
      <motion.div
        className="event-continue"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p>We would be delighted to celebrate with you.</p>

        <div className="event-navigation">

          <button
            className="event-back"
            onClick={onBack}
          >
            <ArrowLeft size={18} />
            Previous
          </button>

          <button
            onClick={onContinue}
          >
            Confirm Your Presence
            <ArrowRight size={18} />
          </button>

        </div>
      </motion.div>

    </section>
  );
}

export default EventDetails;
