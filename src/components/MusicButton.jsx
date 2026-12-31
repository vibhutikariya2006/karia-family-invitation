
import { useRef, useState } from 'react';
import { Music2, VolumeX } from 'lucide-react';
import './MusicButton.css';

function MusicButton() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

 
const toggleMusic = async () => {
  if (!audioRef.current) return;

  if (isPlaying) {
    audioRef.current.pause();
    setIsPlaying(false);
  } else {
    try {
      audioRef.current.currentTime = 60;
      await audioRef.current.play();
      setIsPlaying(true);
    } catch (error) {
      console.error('Unable to play music:', error);
    }
  }
};


  return (
    <>
      <audio
        ref={audioRef}
        src="/music/background.mp3"
        loop
        preload="auto"
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      <button
        className={`music-button ${isPlaying ? 'playing' : ''}`}
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Turn music off' : 'Turn music on'}
        title={isPlaying ? 'Turn music off' : 'Turn music on'}
      >
        {isPlaying ? <Music2 size={23} /> : <VolumeX size={23} />}
      </button>
    </>
  );
}

export default MusicButton;
