import BackButton from "./BackButton";

// Temporary page for screens we haven't built yet. Each one gets replaced in a later section.
export default function ComingSoon({ title, onBack }) {
  return (
    <div className="center-screen">
      <div className="home-head">
        <h2 className="display">{title}</h2>
        <p className="mono small">[ this screen is built in a later section ]</p>
        <BackButton onClick={onBack} />
      </div>
    </div>
  );
}
