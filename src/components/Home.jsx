import { Flower2, Camera, Music, Mail } from "lucide-react";
import NavCard from "./NavCard";
import BackButton from "./BackButton";
import HiddenSurprise from "./HiddenSurprise";
import siteConfig from "../config/siteConfig";

// The "screen" value is what App.jsx uses to decide which page to show.
const CARDS = [
  { screen: "gallery", icon: Camera, title: "Your Little Gallery", description: "Some of my favorite pictures." },
  { screen: "song", icon: Music, title: "Song for You", description: "A song that reminds me of you." },
  { screen: "flower", icon: Flower2, title: "A Flower for You", description: "A special flower, just for you." },
  { screen: "letter", icon: Mail, title: "A Birthday Letter", description: "A few words I wanted you to hear." },
];

export default function Home({ onNavigate, onBack }) {
  return (
    <div className="center-screen">
      <main className="home">
        <header className="home-head">
          <p className="mono small">&gt; welcome back ♡</p>
          <h1 className="display">
            Happy Birthday,
            <span className="name">{siteConfig.name.toUpperCase()}!</span>
          </h1>
          <p className="greeting">{siteConfig.home.subtitle}</p>
        </header>

        <nav className="card-grid" aria-label="Birthday surprises">
          {CARDS.map((card, i) => (
            <NavCard
              key={card.screen}
              icon={card.icon}
              title={card.title}
              description={card.description}
              delay={150 + i * 120}
              onClick={() => onNavigate(card.screen)}
            />
          ))}
        </nav>

        <footer className="home-footer">{siteConfig.home.footer}</footer>

        <BackButton onClick={onBack} />
        <HiddenSurprise />
      </main>
    </div>
  );
}