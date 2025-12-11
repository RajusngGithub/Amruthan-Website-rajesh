import { useState, useRef } from "react";
import { FiPlay, FiPause, FiVolumeX, FiVolume2 } from "react-icons/fi";
import { MdForward10, MdReplay10 } from "react-icons/md";

function MustWatchVideo() {
  const videoRef = useRef(null);

  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;

    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setPlaying(!playing);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !muted;
    setMuted(!muted);
  };

  const forward10 = () => {
    if (videoRef.current) {
      videoRef.current.currentTime += 10;
    }
  };

  const backward10 = () => {
    if (videoRef.current) {
      videoRef.current.currentTime -= 10;
    }
  };

  return (
    <div className="mt-10">
      <h2 className="font-semibold mb-3">Must Watch Before Buy</h2>

      <div className="relative rounded-3xl overflow-hidden shadow-md bg-black">
        {/* VIDEO */}
        <video
          ref={videoRef}
          src="https://www.w3schools.com/html/mov_bbb.mp4"
          autoPlay
          muted={muted}
          loop
          playsInline
          className="w-full h-[280px] object-cover brightness-90"
        />

        {/* GRADIENT OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

        {/* CONTROLS CONTAINER */}
        <div className="absolute bottom-4 left-4 flex items-center gap-4">

          {/* Backward 10 Sec */}
          <button
            onClick={backward10}
            className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-[#1F4D2B] shadow-md hover:scale-105 transition"
          >
            <MdReplay10 className="w-6 h-6" />
          </button>

          {/* Play / Pause */}
          <button
            onClick={togglePlay}
            className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#1F4D2B] shadow-md hover:scale-110 transition"
          >
            {playing ? (
              <FiPause className="w-6 h-6" />
            ) : (
              <FiPlay className="w-6 h-6 ml-1" />
            )}
          </button>

          {/* Forward 10 Sec */}
          <button
            onClick={forward10}
            className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-[#1F4D2B] shadow-md hover:scale-105 transition"
          >
            <MdForward10 className="w-6 h-6" />
          </button>

          {/* Mute / Unmute */}
          <button
            onClick={toggleMute}
            className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-[#1F4D2B] shadow-md hover:scale-105 transition"
          >
            {muted ? (
              <FiVolumeX className="w-6 h-6" />
            ) : (
              <FiVolume2 className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* LABEL TAG */}
        <div className="absolute top-4 left-4 bg-[#2D6640] text-white px-3 py-1 rounded-full text-xs shadow-md">
          Recommended
        </div>
      </div>
    </div>
  );
}

export default MustWatchVideo;
