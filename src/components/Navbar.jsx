import { useEffect, useState } from 'react';

const LINKS = [
  ['#home', 'Home'],
  ['#special', "Today's Special"],
  ['#about', 'About'],
  ['#contact', 'Contact'],
];

export default function Navbar({ count, onOpenCart }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 300);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} aria-label="Main">
      <a className="brand" href="#home">Dolce</a>
      <ul id="menu" className={menuOpen ? 'menu open' : 'menu'}>
        {LINKS.map(([href, label]) => (
          <li key={href}>
            <a href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          </li>
        ))}
      </ul>
      <div className="nav-actions">
        <button type="button" className="cart-toggle" onClick={onOpenCart}>
          Cart <span className="badge">{count}</span>
        </button>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
          <span className="sr-only">Menu</span>
        </button>
      </div>
    </nav>
  );
}
