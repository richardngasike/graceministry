import './leadership.css';

export default function Leadership() {
  const leaders = [
    { name: "Bishop Fred Akama", role: "Bishop", image: "/bishopFred.jpg" },
    { name: "Sir. Michael Muiruri", role: "Senior Pastor", image: "/michaelsidebar.jpg" },
    { name: "Jeff Martin", role: "Head of Media Team", image: "/pastor.jpg" },
    { name: "Ma'm DMM NEKO", role: "Women Leader", image: "/wog.jpg" },
  ];

  return (
    <div className="leadership">
      <h1>Our Leadership</h1>
      <div className="leader-grid">
        {leaders.map((leader, index) => (
          <div key={index} className="leader-card">
            <img src={leader.image} alt={leader.name} />
            <h3>{leader.name}</h3>
            <p>{leader.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}