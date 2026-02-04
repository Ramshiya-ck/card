import React, { useEffect, useState } from "react";

let idCounter = 0;

const HeartTrail = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const handleMove = (e) => {
      const id = idCounter++;
      const newHeart = {
        id,
        x: e.clientX,
        y: e.clientY,
      };
      setHearts((prev) => [...prev.slice(-20), newHeart]);

      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== id));
      }, 900);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="heart-trail-layer" aria-hidden="true">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="trail-heart"
          style={{
            left: heart.x,
            top: heart.y,
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
};

export default HeartTrail;

