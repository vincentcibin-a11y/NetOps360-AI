function Sidebar() {
  const items = [
    ['Dashboard', '#', '▦'],
    ['Devices', '#devices', '◇'],
    ['Topology', '#topology', '⌘'],
    ['Alerts', '#alerts', '!'],
  ]

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">N</div>
        <span>NetOps360</span>
      </div>
      <div>
        <div className="nav-label">Operations</div>
        {items.map(([label, href, icon], index) => (
          <a
            key={label}
            className={`nav-item${index === 0 ? ' active' : ''}`}
            href={href}
          >
            <span className="nav-icon">{icon}</span>
            <span>{label}</span>
          </a>
        ))}
      </div>
    </aside>
  )
}

export default Sidebar
