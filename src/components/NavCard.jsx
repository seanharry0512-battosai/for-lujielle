// One clickable card on the homepage. Reused four times by Home.jsx.
export default function NavCard({ icon: Icon, title, description, onClick, delay = 0 }) {
  return (
    <button className="nav-card" onClick={onClick} style={{ animationDelay: `${delay}ms` }}>
      <span className="nav-icon">
        <Icon size={30} strokeWidth={1.8} />
      </span>
      <span className="nav-title">{title}</span>
      <span className="nav-desc">{description}</span>
    </button>
  );
}
