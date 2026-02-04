import React, { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import musicFile from "../assets/music.mp3";

const ValentineCard = ({ onAccept }) => {
  const cardRef = useRef(null);
  const noButtonRef = useRef(null);
  const yesButtonRef = useRef(null);

  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [initialized, setInitialized] = useState(false);

  const [audio] = useState(() => {
    const a = new Audio(musicFile);
    a.loop = true;
    a.volume = 0.35;
    return a;
  });

  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  // 🎯 Responsive padding for NO jumps
  const getRandomPosition = () => {
    const padding = window.innerWidth < 640 ? 20 : 40;

    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();

      const x = Math.random() * (rect.width - padding * 2) + padding;
      const y = Math.random() * (rect.height - padding * 2) + padding;

      return { x, y };
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const x = Math.random() * (vw - padding * 2) + padding;
    const y = Math.random() * (vh - padding * 2) + padding;

    return { x, y };
  };

  // 🔥 Initial placement beside YES
  useEffect(() => {
    const timer = setTimeout(() => {
      if (cardRef.current && yesButtonRef.current) {
        const cardRect = cardRef.current.getBoundingClientRect();
        const yesRect = yesButtonRef.current.getBoundingClientRect();

        setNoPos({
          x: yesRect.right - cardRect.left + 16,
          y: yesRect.top - cardRect.top,
        });

        setInitialized(true);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const startMusicIfNeeded = () => {
    if (!hasStarted) {
      audio
        .play()
        .then(() => {
          setHasStarted(true);
          setIsMuted(false);
        })
        .catch(() => {});
    }
  };

  const handleYes = () => {
    startMusicIfNeeded();

    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#ff4b8b", "#ff9a9e", "#fad0c4", "#ffe5ec"],
    });

    setTimeout(onAccept, 350);
  };

  const handleNoAttempt = () => {
    const next = getRandomPosition();
    setNoPos(next);
  };

  const toggleMute = () => {
    if (!hasStarted) {
      startMusicIfNeeded();
      return;
    }

    if (audio.muted || audio.paused) {
      audio.muted = false;
      audio
        .play()
        .then(() => setIsMuted(false))
        .catch(() => {});
    } else {
      audio.muted = true;
      audio.pause();
      setIsMuted(true);
    }
  };

  return (
    <div className="page-container" onClick={startMusicIfNeeded}>
      <div className="gradient-bg" />

      <div
        ref={cardRef}
        className="card fade-in"
        style={{ position: "relative" }}
      >
        <div className="cat-illustration">
          <div className="cat-face">
            <div className="cat-ear left" />
            <div className="cat-ear right" />
            <div className="cat-inner-face">
              <div className="cat-eyes">
                <span className="eye left" />
                <span className="eye right" />
              </div>
              <div className="cat-blush left" />
              <div className="cat-blush right" />
              <div className="cat-mouth" />
            </div>
            <div className="cat-paws">
              <div className="paw left" />
              <div className="paw right" />
            </div>
          </div>
        </div>

        <h1 className="title">Shemi, will you be my valentine?</h1>

        <p className="subtitle">
          Pretty please? I brought a kitty just for you. 🐾
        </p>

        <div className="buttons-row">
          <button
            ref={yesButtonRef}
            className="btn yes-btn"
            onClick={handleYes}
          >
            YES 💘
          </button>

          <button
            ref={noButtonRef}
            className="btn no-btn evasive"
            style={{
              position: "absolute",
              left: `${noPos.x}px`,
              top: `${noPos.y}px`,
              opacity: initialized ? 1 : 0,
              transition: "left 0.12s ease-out, top 0.12s ease-out",
            }}
            onMouseEnter={handleNoAttempt}
            onClick={handleNoAttempt}
          >
            NO
          </button>
        </div>
      </div>

      <button className="mute-toggle" onClick={toggleMute}>
        {isMuted || !hasStarted ? "🔈 Music" : "🔊 Playing"}
      </button>
    </div>
  );
};

export default ValentineCard;
