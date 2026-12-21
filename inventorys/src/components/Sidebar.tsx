import { Icon } from './Icon'
import { useTranslation } from 'react-i18next'

type SidebarProps = {
  activeNav: string
  itemCount: number
  onNavigate: (name: string) => void
}

export function Sidebar({ activeNav, itemCount, onNavigate }: SidebarProps) {
  const { t } = useTranslation()
  const navItems = [
    { name: 'All items', key: 'allItems', icon: 'grid' },
    { name: 'Containers', key: 'containers', icon: 'box' },
    { name: 'Locations', key: 'locations', icon: 'map' },
    { name: 'Favorites', key: 'favorites', icon: 'heart' },
    { name: 'Settings', key: 'settings', icon: 'settings' },
  ]

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><Icon name="box" size={21} /></div>
        <span>Inventorys</span>
      </div>
      <nav className="main-nav" aria-label={t('nav.main')}>
        {navItems.map(({ name, key, icon }) => (
          <button
            key={name}
            className={activeNav === name ? 'nav-item active' : 'nav-item'}
            aria-label={t(`nav.${key}`)}
            onClick={() => onNavigate(name)}
          >
            <Icon name={icon} />
            <span>{t(`nav.${key}`)}</span>
            {name === 'All items' && <strong>{itemCount}</strong>}
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="profile">
          <div className="avatar">AM</div>
          <div><b>Alex Morgan</b><span>{t('profile.personalSpace')}</span></div>
        </div>
      </div>
    </aside>
  )
}
