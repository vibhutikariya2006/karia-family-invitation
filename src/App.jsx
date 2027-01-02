
import { useState, useCallback } from 'react';

import CurtainIntro from './components/CurtainIntro';
import Opening from './components/Opening';
import HomeReveal from './components/HomeReveal';
import InvitationCard from './components/InvitationCard';
import EventDetails from './components/EventDetails';
import RSVP from './components/RSVP';
import ThankYou from './components/ThankYou';
import MusicButton from './components/MusicButton';

import './App.css';

function App() {
  const [stage, setStage] = useState(0);
  const [attendance, setAttendance] = useState('yes');

  const finishCurtain = useCallback(() => {
    setStage(1);
  }, []);

  const goNext = () => {
    setStage((prev) => Math.min(prev + 1, 6));
  };

  const goBack = () => {
    setStage((prev) => Math.max(prev - 1, 1));
  };

  const finishRSVP = (response) => {
    setAttendance(response);
    setStage(6);
  };

  return (
    <main className="app">
      {stage === 0 && <CurtainIntro onComplete={finishCurtain} />}

      {stage === 1 && (
  <Opening
    onEnter={() => {
      window.dispatchEvent(
        new Event('start-invitation-music')
      );
      goNext();
    }}
  />
)}

      {stage === 2 && (
        <HomeReveal onContinue={goNext} onBack={goBack} />
      )}

      {stage === 3 && (
        <InvitationCard onContinue={goNext} onBack={goBack} />
      )}

      {stage === 4 && (
        <EventDetails onContinue={goNext} onBack={goBack} />
      )}

      {stage === 5 && (
        <RSVP onBack={goBack} onSuccess={finishRSVP} />
      )}

      {stage === 6 && (
        <ThankYou attendance={attendance} onBack={goBack} />
      )}

      <MusicButton />
    </main>
  );
}

export default App;
