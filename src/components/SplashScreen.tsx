import { useState, useEffect } from "react";

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(() => setFadeOut(true), 300);
      setTimeout(() => onComplete(), 800);
    }
  }, [progress, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center transition-opacity duration-500 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Animated background orbs */}
      <div className="absolute top-1/4 right-1/3 w-[300px] h-[300px] bg-pink-soft/30 rounded-full blur-[80px] animate-pulse" />
      <div className="absolute bottom-1/3 left-1/4 w-[250px] h-[250px] bg-lavender/20 rounded-full blur-[80px] animate-pulse" />

      {/* Logo animation */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="text-6xl mb-6 animate-bounce">✨</div>
        
        <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-2">
          <span
            className="inline-block animate-[fadeUp_0.6s_ease-out_forwards]"
            style={{ opacity: 0 }}
          >
            EMOJI
          </span>{" "}
          <span
            className="inline-block text-pink-soft animate-[fadeUp_0.6s_ease-out_forwards]"
            style={{ opacity: 0, animationDelay: "0.15s" }}
          >
            GIRL
          </span>
        </h1>

        <p
          className="font-body text-muted-foreground text-sm mb-8 animate-[fadeUp_0.6s_ease-out_forwards]"
          style={{ opacity: 0, animationDelay: "0.3s" }}
        >
          Loading magic...
        </p>

        {/* Progress bar */}
        <div className="w-48 h-1 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-pink-soft to-pink-medium rounded-full transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <span
          className="font-body text-xs text-muted-foreground mt-3 animate-[fadeUp_0.6s_ease-out_forwards]"
          style={{ opacity: 0, animationDelay: "0.4s" }}
        >
          {progress}%
        </span>
      </div>

      {/* Floating decorative circles */}
      <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-pink-soft rounded-full animate-[floatCircle_3s_ease-in-out_infinite]" />
      <div className="absolute bottom-1/3 right-1/4 w-4 h-4 bg-pink-medium rounded-full animate-[floatCircle_4s_ease-in-out_infinite_0.5s]" />
      <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-lavender rounded-full animate-[floatCircle_3.5s_ease-in-out_infinite_1s]" />
    </div>
  );
};

export default SplashScreen;
