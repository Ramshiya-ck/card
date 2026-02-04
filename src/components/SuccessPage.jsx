import React from "react";

const SuccessPage = () => {
  return (
    <div className="page-container">
      <div className="gradient-bg" />
      <div className="card success-card fade-in">
        <div className="cats-hugging">
          <div className="cat cat-left">
            <div className="cat-ear left" />
            <div className="cat-ear right" />
            <div className="cat-inner-face">
              <div className="cat-eyes closed">
                <span className="eye left" />
                <span className="eye right" />
              </div>
              <div className="cat-blush left" />
              <div className="cat-blush right" />
              <div className="cat-mouth smiling" />
            </div>
          </div>
          <div className="cat cat-right">
            <div className="cat-ear left" />
            <div className="cat-ear right" />
            <div className="cat-inner-face">
              <div className="cat-eyes closed">
                <span className="eye left" />
                <span className="eye right" />
              </div>
              <div className="cat-blush left" />
              <div className="cat-blush right" />
              <div className="cat-mouth smiling" />
            </div>
          </div>
        </div>

        <h1 className="title success-title">Yay! 💖</h1>
        <p className="subtitle success-subtitle">Ramshy will be so happy!</p>

        <div className="floating-hearts">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className={`floating-heart heart-${(i % 4) + 1}`}>
              ♥
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;

