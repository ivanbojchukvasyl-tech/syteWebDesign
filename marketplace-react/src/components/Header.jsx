import { useEffect, useState } from "react";

function Header() {
  // Той самий ключ localStorage, що й у версії на чистому HTML/JS
  const [isLight, setIsLight] = useState(
    () => localStorage.getItem("theme") === "light"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("light-theme", isLight);
    localStorage.setItem("theme", isLight ? "light" : "dark");
  }, [isLight]);

  return (
    <div className="site-top">
      <header className="site-header">
        <button
          id="theme-toggle"
          className="btn btn--ghost"
          type="button"
          onClick={() => setIsLight((value) => !value)}
        >
          {isLight ? "☀️" : "🌙"} Змінити тему
        </button>
        <div className="brand">
          <h1>MarketPlace</h1>
          <p>Знаходь потрібне. Продавай легко.</p>
        </div>
      </header>

      <nav className="site-nav">
        <ul>
          <li><a href="#home">Головна</a></li>
          <li><a href="#catalog">Каталог товарів</a></li>
          <li><a href="#reviews">Відгуки</a></li>
          <li><a href="#sell">Продати товар</a></li>
          <li><a href="#about">Про нас</a></li>
          <li><a href="#contacts">Контакти</a></li>
        </ul>
      </nav>
    </div>
  );
}

export default Header;
