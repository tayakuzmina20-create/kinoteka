import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <NavLink to="/" className="logo">
          🎬 Кінотека
        </NavLink>
        <nav className="nav">
          <NavLink to="/" className="nav-link">
            Головна
          </NavLink>
          <NavLink to="/my-lists" className="nav-link">
            Мої списки
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
