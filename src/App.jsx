import { useState } from "react";
import FloatingParticles from "./components/FloatingParticles";
import LoginScreen from "./components/LoginScreen";
import WelcomePopup from "./components/WelcomePopup";
import Home from "./components/Home";
import FlowerScreen from "./components/FlowerScreen";
import GalleryScreen from "./components/GalleryScreen";
import SongScreen from "./components/SongScreen";
import LetterScreen from "./components/LetterScreen";
import ClosingScreen from "./components/ClosingScreen";

export default function App() {
  // "trail" remembers every screen she has opened, in order. The last one is the current screen.
  const [trail, setTrail] = useState(["login"]);
  const screen = trail[trail.length - 1];

  // Open a screen and remember where she came from (ignores a double tap on the same screen).
  const navigate = (to) => setTrail((t) => (t[t.length - 1] === to ? t : [...t, to]));
  // Go back to the screen she was on just before this one.
  const goBack = () => setTrail((t) => (t.length > 1 ? t.slice(0, -1) : t));
  // Jump straight to the homepage (used by the closing screen's "Back to Home").
  const goHome = () =>
    setTrail((t) => {
      const i = t.lastIndexOf("home");
      return i >= 0 ? t.slice(0, i + 1) : [...t, "home"];
    });

  return (
    <>
      <FloatingParticles />
      {screen === "login" && <LoginScreen onUnlock={() => navigate("welcome")} />}
      {screen === "welcome" && <WelcomePopup onOpen={() => navigate("home")} onBack={goBack} />}
      {screen === "home" && <Home onNavigate={navigate} onBack={goBack} />}
      {screen === "flower" && <FlowerScreen onBack={goBack} />}
      {screen === "gallery" && <GalleryScreen onBack={goBack} />}
      {screen === "song" && <SongScreen onBack={goBack} />}
      {screen === "letter" && <LetterScreen onBack={goBack} onNext={() => navigate("closing")} />}
      {screen === "closing" && <ClosingScreen onBack={goBack} onHome={goHome} />}
    </>
  );
}