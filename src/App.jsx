import React, { useState } from "react";
import ValentineCard from "./components/ValentineCard.jsx";
import SuccessPage from "./components/SuccessPage.jsx";
import HeartTrail from "./components/HeartTrail.jsx";

function App() {
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="app-root">
      <HeartTrail />
      {accepted ? (
        <SuccessPage />
      ) : (
        <ValentineCard onAccept={() => setAccepted(true)} />
      )}
    </div>
  );
}

export default App;

