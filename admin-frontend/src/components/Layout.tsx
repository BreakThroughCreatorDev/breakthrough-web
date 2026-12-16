import { useEffect, useState, type ReactNode } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../auth';
import { Logo, ThemeToggle } from './Theme';

// Public website. If not set at build time and the panel runs on admin.<domain>, link to <domain>.
const SITE_URL =
  import.meta.env.VITE_SITE_URL ||
  (location.hostname.startsWith('admin.') ? `${location.protocol}//${location.host.slice('admin.'.length)}` : 'http://localhost:3000');

// Small inline icons (no icon library needed).
const icons = {
  works: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="9" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" />
      <rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" />
    </svg>
  ),
  plus: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
  ),
  external: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  ),
  logout: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h11" />
    </svg>
  ),
  menu: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
  ),
};

// Sidebar menu. Add new modules here later (e.g. Services, Team).
const menu = [
  { section: 'Content', items: [
      { to: '/works', label: 'Works', icon: icons.works, match: (p: string) => p.startsWith('/works') && p !== '/works/new' },
      { to: '/works/new', label: 'Add project', icon: icons.plus, match: (p: string) => p === '/works/new' },
    ],
  },
];

const pageTitle = (path: string) => (path === '/works/new' ? 'New project' : path.startsWith('/works/') ? 'Edit project' : 'Works');

export default function Layout({ children }: { children: ReactNode }) {
  const { email, logout } = useAuth();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className={`app ${open ? 'menu-open' : ''}`}>
      <aside className="sidebar" aria-label="Main menu">
        <div className="sidebar-brand">
          <Logo />
          <span className="brand-tag">Admin</span>
        </div>

        <nav className="sidebar-nav">
          {menu.map((group) => (
            <div key={group.section} className="nav-group">
              <div className="nav-label">{group.section}</div>
              {group.items.map((item) => (
                <NavLink key={item.to} to={item.to} className={() => `nav-item ${item.match(pathname) ? 'active' : ''}`}>
                  {item.icon}
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>
          ))}
          <div className="nav-group">
            <div className="nav-label">Website</div>
            <a href={SITE_URL} target="_blank" rel="noreferrer" className="nav-item">
              {icons.external}
              <span>View website</span>
            </a>
          </div>
        </nav>

        <div className="sidebar-user">
          <div className="avatar">{(email || 'A')[0].toUpperCase()}</div>
          <div className="user-info">
            <b>Administrator</b>
            <span title={email || ''}>{email}</span>
          </div>
          <button className="icon-btn" onClick={logout} title="Log out" aria-label="Log out">{icons.logout}</button>
        </div>
      </aside>

      <div className="backdrop" onClick={() => setOpen(false)} />

      <div className="main">
        <header className="topbar">
          <button className="icon-btn menu-toggle" onClick={() => setOpen(true)} aria-label="Open menu">{icons.menu}</button>
          <div className="crumb">
            <span className="muted">Content</span>
            <span className="muted">/</span>
            <b>{pageTitle(pathname)}</b>
          </div>
          <ThemeToggle />
        </header>
        <main className="page">{children}</main>
      </div>
    </div>
  );
}
