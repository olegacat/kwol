import './Header.css';

export function Header() {
  return (
    <header className="header">
      <div className="header__wrapper">
        <img src="/logo.svg" alt="kwol" className="header__logo" />
        <div className="header__right">
          <img src="/notif.svg" alt="" className="header__icon" aria-hidden />
          <img src="/square.svg" alt="" className="header__icon" aria-hidden />
        </div>
      </div>
    </header>
  );
}
