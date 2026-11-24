import { useState } from "react";
import FloatingParticles from "./components/FloatingParticles";
import WelcomePopup from "./components/WelcomePopup";
import Home from "./components/Home";
import FlowerScreen from "./components/FlowerScreen";
import GalleryScreen from "./components/GalleryScreen";
import SongScreen from "./components/SongScreen";
import LetterScreen from "./components/LetterScreen";

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const goHome = () => setScreen("home");

  return (
    <>
      <FloatingParticles />
      {screen === "welcome" && <WelcomePopup onOpen={goHome} />}
      {screen === "home" && <Home onNavigate={setScreen} />}
      {screen === "flower" && <FlowerScreen onBack={goHome} />}
      {screen === "gallery" && <GalleryScreen onBack={goHome} />}
      {screen === "song" && <SongScreen onBack={goHome} />}
      {screen === "letter" && <LetterScreen onBack={goHome} />}
    </>
  );
}