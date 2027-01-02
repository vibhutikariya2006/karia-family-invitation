
import { useRef, useState, useEffect } from 'react';
import { Music2, VolumeX } from 'lucide-react';
import './MusicButton.css';

function MusicButton() {
  const audioRef = useRef(null);
  const startedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const startMusic = async () => {
      const audio = audioRef.current;

      if (!audio || startedRef.current) return;

      try {
        if (audio.readyState >= 1) {
          audio.currentTime = 35;
        } else {
          audio.addEventListener(
            'loadedmetadata',
            () => {
              audio.currentTime = 35;
            },
            { once: true }
          );
        }

        await audio.play();
        startedRef.current = true;
        setIsPlaying(true);
      } catch (error) {
        console.log('Music playback requires user interaction:', error);
      }
    };

    window.addEventListener('start-invitation-music', startMusic);

    return () => {
      window.removeEventListener('start-invitation-music', startMusic);
    };
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        startedRef.current = true;
        setIsPlaying(true);
      } catch (error) {
        console.error('Unable to play music:', error);
      }
    }
  };
  useEffect(() => {
  if (audioRef.current) {
    audioRef.current.volume = 0.2;
  }
}, []);

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/background.mp3"
        loop
        preload="auto"
          volume={0.2}

        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      <button
        className={`music-button ${isPlaying ? 'playing' : ''}`}
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Mute music' : 'Play music'}
        title={isPlaying ? 'Mute music' : 'Play music'}
      >
        {isPlaying ? (
          <Music2 size={23} />
        ) : (
          <VolumeX size={23} />
        )}
      </button>
    </>
  );
}

export default MusicButton;
