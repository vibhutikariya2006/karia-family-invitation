
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Clock,
  Navigation,
  CalendarPlus,
  Download,
} from 'lucide-react';

const events = [
  {
    id: 'morning',
    type: 'MORNING CELEBRATION',
    title: 'Nav Chandi Yagna',
    date: 'Friday, 22 January 2027',
    time: '7:00 AM onwards',
    extra: 'Purnahuti at 12:30 PM',
    venue: 'Hari Sadan',
    address:
      'Plot 289–292, Sanjay Vatika, Street 4, Neel City Campus, near Saurashtra University Road, Rajkot, Gujarat, India',
    mapUrl: 'https://maps.app.goo.gl/ZWxPzv1uwZRd7gym8',
    start: '20270122T070000',
    end: '20270122T133000',
  },
  {
    id: 'evening',
    type: 'EVENING CELEBRATION',
    title: 'Maha Prasad & Shrinathji Ni Jhanki',
    date: 'Friday, 22 January 2027',
    time: 'Maha Prasad: 7:00 PM – 9:00 PM',
    extra: 'Shrinathji Ni Jhanki: 9:00 PM onwards',
    venue: 'Raaga Party Lawns',
    address:
      'Near Arjun School, Nyari Dam Road, Vajdi, Kalavad Road, Rajkot 360005, Gujarat, India',
    mapUrl: 'https://maps.app.goo.gl/ugU9aEBci22jnPN36',
    start: '20270122T190000',
    end: '20270123T000000',
  },
];

function escapeICS(value) {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function getGoogleCalendarUrl(event) {
  const details = [
    event.extra,
    `Venue: ${event.venue}`,
    `Address: ${event.address}`,
    `Directions: ${event.mapUrl}`,
  ].join('\n');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${event.start}/${event.end}`,
    details,
    location: event.address,
    ctz: 'Asia/Kolkata',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}


function downloadCalendarFile(event) {
  const formatDate = (date) =>
    date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

  const now = formatDate(new Date());

  const description = [
    event.extra,
    `Venue: ${event.venue}`,
    `Address: ${event.address}`,
    `Directions: ${event.mapUrl}`,
  ].join('\\n');

  const calendarContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Karia Family//Home Celebration//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${event.id}@karia-family.com`,
    `DTSTAMP:${now}`,
    `DTSTART;TZID=Asia/Kolkata:${event.start}`,
    `DTEND;TZID=Asia/Kolkata:${event.end}`,
    `SUMMARY:${escapeICS(event.title)}`,
    `DESCRIPTION:${escapeICS(description)}`,
    `LOCATION:${escapeICS(event.venue + ', ' + event.address)}`,
    `URL:${event.mapUrl}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
    ''
  ].join('\r\n');

  const blob = new Blob([calendarContent], {
    type: 'text/calendar;charset=utf-8',
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = `${event.id}-celebration.ics`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}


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
            key={event.id}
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

            {/* Calendar Buttons */}
            <div className="event-calendar-actions">

              {/* <button
                type="button"
                className="calendar-button"
                onClick={() => downloadCalendarFile(event)}
              >
                <CalendarPlus size={18} />
                Add to Calendar
              </button> */}

              <a
                href={getGoogleCalendarUrl(event)}
                target="_blank"
                rel="noopener noreferrer"
                className="google-calendar-button"
              >
               <CalendarPlus size={18} />
               Add to Google Calendar
              </a>

            </div>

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

          <button onClick={onContinue}>
            Confirm Your Presence
            <ArrowRight size={18} />
          </button>

        </div>
      </motion.div>

    </section>
  );
}

export default EventDetails;



// import { motion } from 'framer-motion';
// import {
//   ArrowLeft,
//   ArrowRight,
//   MapPin,
//   Clock,
//   Navigation,
// } from 'lucide-react';

// const events = [
//   {
//     id: 'morning',
//     type: 'MORNING CELEBRATION',
//     title: 'Nav Chandi Yagna',
//     date: 'Friday, 22 January 2027',
//     time: '7:00 AM onwards',
//     extra: 'Purnahuti at 12:30 PM',
//     venue: 'Hari Sadan',
//     address:
//       'Plot 289–292, Sanjay Vatika, Street 4, Neel City Campus, near Saurashtra University Road, Rajkot, Gujarat, India',
//     mapUrl: 'https://maps.app.goo.gl/ZWxPzv1uwZRd7gym8',
//   },
//   {
//     id: 'evening',
//     type: 'EVENING CELEBRATION',
//     title: 'Maha Prasad & Shrinathji Ni Jhanki',
//     date: 'Friday, 22 January 2027',
//     time: 'Maha Prasad: 7:00 PM – 9:00 PM',
//     extra: 'Shrinathji Ni Jhanki: 9:00 PM onwards',
//     venue: 'Raaga Party Lawns',
//     address:
//       'Near Arjun School, Nyari Dam Road, Vajdi, Kalavad Road, Rajkot 360005, Gujarat, India',
//     mapUrl: 'https://maps.app.goo.gl/ugU9aEBci22jnPN36',
//   },
// ];

// function EventDetails({ onContinue, onBack }) {
//   return (
//     <section className="event-details">

//       <motion.div
//         className="event-heading"
//         initial={{ opacity: 0, y: 25 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.8 }}
//       >
//         <p>JOIN US IN OUR CELEBRATION</p>

//         <h1>Celebrations & Gatherings</h1>

//         <span>✦</span>

//         <p className="event-intro">
//           Two beautiful occasions, one memorable day,
//           filled with devotion, gratitude and togetherness.
//         </p>
//       </motion.div>

//       <div className="event-grid">
//         {events.map((event, index) => (
//           <motion.article
//             className="event-card"
//             key={event.id}
//             initial={{ opacity: 0, y: 35 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8, delay: index * 0.2 }}
//           >
//             <p className="event-type">{event.type}</p>

//             <h2>{event.title}</h2>

//             <div className="event-divider">✦</div>

//             <p className="event-date">{event.date}</p>

//             <div className="event-info">
//               <Clock size={19} />
//               <span>{event.time}</span>
//             </div>

//             <p className="event-extra">{event.extra}</p>

//             <div className="event-info venue-info">
//               <MapPin size={20} />
//               <div>
//                 <strong>{event.venue}</strong>
//                 <p>{event.address}</p>
//               </div>
//             </div>

//             <a
//               href={event.mapUrl}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="map-button"
//               aria-label={`Open directions to ${event.venue}`}
//             >
//               <Navigation size={18} />
//               Get Directions
//             </a>

//           </motion.article>
//         ))}
//       </div>

//       {/* No Gifts Message */}
//       <motion.div
//         className="event-gift-message"
//         initial={{ opacity: 0, y: 20 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.8 }}
//       >
//         <span>✦</span>

//         <h3>A Gentle Note</h3>

//         <p>
//           Your presence and blessings are the greatest gifts
//           we could ever ask for. We humbly request no gifts —
//           your love and good wishes are more than enough.
//         </p>

//         <span>✦</span>
//       </motion.div>

//       {/* Navigation */}
//       <motion.div
//         className="event-continue"
//         initial={{ opacity: 0, y: 20 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//       >
//         <p>We would be delighted to celebrate with you.</p>

//         <div className="event-navigation">

//           <button
//             className="event-back"
//             onClick={onBack}
//           >
//             <ArrowLeft size={18} />
//             Previous
//           </button>

//           <button onClick={onContinue}>
//             Confirm Your Presence
//             <ArrowRight size={18} />
//           </button>

//         </div>
//       </motion.div>

//     </section>
//   );
// }

// export default EventDetails;
