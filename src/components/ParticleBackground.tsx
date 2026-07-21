import { useEffect, useRef } from "react";
import { Fireworks } from "fireworks-js";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";


const ParticleBackground = () => {
  const containerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!containerRef.current) return;

    const fireworks = new Fireworks(containerRef.current, {
      hue: { min: 0, max: 360 },
      opacity: 0.5,
      acceleration: 1.05,
      friction: 0.95,
      gravity: 1.2,
      particles: 200,
      traceLength: 4,
      explosion: 6,
      intensity: 60,
      flickering: 50,
      sound: {
        enabled: true, // ✅ corrected
        files: [
          "https://fireworks.js.org/sounds/explosion0.mp3",
          "https://fireworks.js.org/sounds/explosion1.mp3",
          "https://fireworks.js.org/sounds/explosion2.mp3",
        ],
        volume: { min: 4, max: 8 },
      },
      boundaries: {
        x: 50,
        y: 50,
        width: window.innerWidth,
        height: window.innerHeight,
      },
    });

    fireworks.start();

    return () => fireworks.stop();
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-900 via-pink-800 to-yellow-700">
      {/* Fireworks background */}
      <div ref={containerRef} className="absolute inset-0 z-0" />

      {/* Foreground content */}
      <div className="relative z-10 text-center space-y-8">
        <h1 className="text-4xl md:text-6xl font-extrabold text-yellow-300 drop-shadow-[0_0_20px_rgba(255,255,100,0.9)]">
          🎂 Happy Birthday My Bestie 🎂
        </h1>

        <Button
    className="text-2xl py-6 px-10 font-semibold bg-gradient-to-r from-pink-500 to-purple-600 shadow-2xl hover:scale-105 transition-transform"
    onClick={() => navigate("/birthday-book")}
  >
    ✨ Some More is There ✨
  </Button>
      </div>
    </div>
  );
};

export default ParticleBackground;
