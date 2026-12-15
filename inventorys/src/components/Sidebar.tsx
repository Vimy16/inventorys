import { Icon } from './Icon'

type SidebarProps = {
  activeNav: string
  itemCount: number
  onNavigate: (name: string) => void
}

export function Sidebar({ activeNav, itemCount, onNavigate }: SidebarProps) {
  const navItems = [
    ['All items', 'grid'],
    ['Containers', 'box'],
    ['Locations', 'map'],
    ['Favorites', 'heart'],
  ]

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><Icon name="box" size={21} /></div>
        <span>Inventorys</span>
      </div>
      <nav className="main-nav" aria-label="Main navigation">
        {navItems.map(([label, icon]) => (
          <button
            key={label}
            className={activeNav === label ? 'nav-item active' : 'nav-item'}
            onClick={() => onNavigate(label)}
          >
            <Icon name={icon} />
            <span>{label}</span>
            {label === 'All items' && <strong>{itemCount}</strong>}
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="profile">
          <div className="avatar">AM</div>
          <div><b>Alex Morgan</b><span>Personal space</span></div>
        </div>
      </div>
    </aside>
  )
}
