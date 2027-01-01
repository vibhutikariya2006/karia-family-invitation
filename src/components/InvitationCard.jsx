
// import { motion } from 'framer-motion';
// import {
//   CalendarDays,
//   MapPin,
//   Flame,
//   Sun,
//   Utensils,
//   Landmark,
// } from 'lucide-react';

// const morningMap =
//   'https://www.google.com/maps/search/?api=1&query=' +
//   encodeURIComponent(
//     'Hari Sadan, Plot 289, 290, 291 and 292, Sanjay Vatika, Street 4, Neel City Campus, near Saurashtra University Road, Rajkot, Gujarat, India'
//   );

// const eveningMap =
//   'https://www.google.com/maps/search/?api=1&query=' +
//   encodeURIComponent(
//     'Raaga Party Lawns, Near Arjun School, Nyari Dam Road, Vajdi, Kalavad Road, Rajkot 360005, Gujarat, India'
//   );

// function Divider() {
//   return (
//     <div className="royal-divider">
//       <span>━━━━━━ ❀ ━━━━━━</span>
//     </div>
//   );
// }

// function BusinessNames() {
//   return (
//     <>
//       <p className="business-heading">
//         WITH BEST WISHES &amp; BLESSINGS
//       </p>

//       <div className="business-grid">
//         <div>
//           <strong>DEV CHEMICALS</strong>
//           <span>Morbi</span>
//         </div>
//         <div>
//           <strong>DEV FINE CHEM</strong>
//           <span>Jetpur</span>
//         </div>
//         <div>
//           <strong>DEV GIR FARM</strong>
//           <span>Mitana</span>
//         </div>
//       </div>
//     </>
//   );
// }

// function DatePlaque() {
//   return (
//     <div className="royal-date">
//       <CalendarDays size={22} />
//       <span>FRIDAY, 22ND JANUARY 2027</span>
//     </div>
//   );
// }

// function Venue({ title, address, map }) {
//   return (
//     <div className="royal-venue">
//       <div className="venue-heading">
//         <span />
//         <MapPin size={19} />
//         <span>VENUE</span>
//         <span />
//       </div>

//       <h2>{title}</h2>

//       <p>{address}</p>

//       <a
//         href={map}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="royal-map-link"
//       >
//         <MapPin size={17} />
//         VIEW LOCATION
//       </a>
//     </div>
//   );
// }

// function FamilyFooter({ closing, mantra }) {
//   return (
//     <>
//       <Divider />

//       <div className="royal-family">
//         <p>With Warm Regards</p>
//         <h3>Mr. Deveshbhai Harishbhai Karia &amp; Family</h3>
//       </div>

//       <Divider />

//       <BusinessNames />

//       <p className="royal-closing">{closing}</p>

//       <div className="royal-mantra">{mantra}</div>
//     </>
//   );
// }

// function MorningInvitation() {
//   return (
//     <motion.section
//       className="royal-card morning-card"
//       initial={{ opacity: 0, y: 35 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 1 }}
//     >
//       <div className="royal-frame">
//         <div className="royal-content">

//           <div className="artwork morning-artwork">
//             <img
//               src="/images/krishna-morning.png"
//               alt="Lord Krishna playing the flute"
//             />
//           </div>

//           <p className="sacred-heading">
//             ॥ Shree Ganeshaya Namah ॥
//           </p>

//           <p className="divine-blessing">
//             With the Divine Blessings of Our Kuldevi &amp;
//             Surapura Dada.
//           </p>

//           <h1 className="royal-main-title">
//             NAV CHANDI YAGNA
//           </h1>

//           <div className="royal-subtitle">
//             A Sacred Beginning • A New Chapter • Divine Blessings
//           </div>

//           <div className="royal-copy">
//             <p>
//               With immense joy and devotion, we cordially
//               invite you and your family to grace the
//               auspicious occasion of the Nav Chandi Yagna
//               at our new residence.
//             </p>

//             <p>
//               As we embark upon this beautiful new journey,
//               we seek the divine blessings of the Almighty
//               and would be honoured by your gracious
//               presence and heartfelt blessings.
//             </p>
//           </div>

//           <DatePlaque />

//           <div className="royal-events">
//             <div>
//               <Sun size={29} />
//               <h3>MORNING CEREMONY</h3>
//               <h4>NAV CHANDI YAGNA</h4>
//               <p>7:00 AM onwards</p>
//             </div>

//             <div>
//               <Flame size={29} />
//               <h3>PURNAHUTI</h3>
//               <p>12:30 PM</p>
//             </div>
//           </div>

//           <Venue
//             title="HARI SADAN"
//             address={
//               <>
//                 Plot No. 289, 290, 291 &amp; 292,<br />
//                 Sanjay Vatika, Street No. 4,<br />
//                 Neel City Campus,<br />
//                 Near Saurashtra University Road,<br />
//                 Rajkot.
//               </>
//             }
//             map={morningMap}
//           />

//           <FamilyFooter
//             closing="Your presence and blessings will make this auspicious beginning even more meaningful."
//             mantra="॥ जय माता दी ॥"
//           />

//           <div className="havan-artwork">
//             <img
//               src="/images/havan-fire.png"
//               alt="Sacred havan fire"
//             />
//           </div>

//         </div>
//       </div>
//     </motion.section>
//   );
// }

// function EveningInvitation() {
//   return (
//     <motion.section
//       className="royal-card evening-card"
//       initial={{ opacity: 0, y: 35 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 1 }}
//     >
//       <div className="royal-frame">
//         <div className="royal-content">

//           <div className="artwork evening-artwork">
//             <img
//               src="/images/shrinathji-evening.jpg"
//               alt="Beloved Shrinathji"
//             />
//           </div>

//           <p className="sacred-heading">
//             ॥ Jai Shree Krishna ॥
//           </p>

//           <h1 className="royal-evening-title">
//             An Evening of Divine Grace,
//             Devotion &amp; Celebration
//           </h1>

//           <div className="royal-copy">
//             <p>
//               With hearts filled with joy and gratitude,
//               we warmly invite you and your family to join
//               us for a beautiful evening of togetherness,
//               devotion and divine blessings.
//             </p>

//             <p>
//               On the auspicious occasion of our new home,
//               we would be delighted to have you with us
//               for Maha Prasad and the divine arrival of
//               our beloved Shrinathji.
//             </p>
//           </div>

//           <DatePlaque />

//           <h2 className="evening-section-heading">
//             ✧ THE EVENING CELEBRATIONS ✧
//           </h2>

//           <div className="royal-events">
//             <div>
//               <Utensils size={29} />
//               <h3>MAHA PRASAD</h3>
//               <p>7:00 PM – 9:00 PM</p>
//             </div>

//             <div>
//               <Landmark size={29} />
//               <h3>SHRINATHJI NI JHANKI</h3>
//               <p>9:00 PM onwards</p>
//             </div>
//           </div>

//           <p className="royal-welcome">
//             Join us in welcoming our beloved Shrinathji
//             and witnessing a mesmerising live Jhanki,
//             filled with devotion, grace and divine blessings.
//           </p>

//           <Venue
//             title="RAAGA PARTY LAWNS"
//             address={
//               <>
//                 Near Arjun School,<br />
//                 Nyari Dam Road, Vajdi,<br />
//                 Kalavad Road,<br />
//                 Rajkot, Gujarat – 360005.
//               </>
//             }
//             map={eveningMap}
//           />

//           <FamilyFooter
//             closing="Your presence is our greatest blessing."
//             mantra="॥ Jai Shree Krishna ॥"
//           />

//         </div>
//       </div>
//     </motion.section>
//   );
// }

// function InvitationCard() {
//   return (
//     <main className="invitation-page royal-invitation-page">
//       <MorningInvitation />
//       <EveningInvitation />
//     </main>
//   );
// }

// export default InvitationCard;





import { motion } from 'framer-motion';

function InvitationCard({ onContinue, onBack }) {
  return (
    <section className="invitation-reveal">

      <motion.div
        className="invitation-heading"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <p>WITH DIVINE BLESSINGS</p>
        <h1>Our Invitations</h1>
        <span>✦</span>
      </motion.div>

      {/* Morning Invitation */}
      <motion.div
        className="invitation-card-image"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <img
          src="/images/invitation-card.webp"
          alt="Morning Nav Chandi Yagna invitation"
        />
      </motion.div>

      {/* Evening Invitation */}
      <motion.div
        className="invitation-card-image"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <img
          src="/images/evening-invitation.webp"
          alt="Evening Shrinathji celebration invitation"
        />
      </motion.div>

      {/* Navigation */}
      <div className="invitation-navigation">

        <motion.button
          className="invitation-back"
          onClick={onBack}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          ← Previous
        </motion.button>

        <motion.button
          className="invitation-continue"
          onClick={onContinue}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          Explore Event Details →
        </motion.button>

      </div>

    </section>
  );
}

export default InvitationCard;
