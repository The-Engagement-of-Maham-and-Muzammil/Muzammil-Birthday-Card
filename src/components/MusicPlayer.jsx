import { useRef, useState } from "react";
import { Music2, VolumeX } from "lucide-react";

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch (error) {
        alert("Please add your music file inside public/music/");
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/music.mp3"
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      <button
        className="music-button"
        onClick={toggleMusic}
        aria-label={playing ? "Pause music" : "Play music"}
      >
        {playing ? <VolumeX /> : <Music2 />}
        <span>{playing ? "Pause Music" : "Play Music"}</span>
      </button>
    </>
  );
}