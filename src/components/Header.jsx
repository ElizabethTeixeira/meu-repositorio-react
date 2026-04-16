import React from "react";

const Header = ({ toggleTheme, isDarkMode }) => {
  return (
    <header className="header">
      <div className="logo">ELIZABETH TEIXEIRA</div>
      <nav className="menu">
        <ul>
          <li>
            <a href="#sobre">Sobre Mim</a>
          </li>
          <li>
            <a href="#habilidades">Habilidades</a>
          </li>
          <li>
            <a href="#projetos">Projetos</a>
          </li>
          <li>
            <a href="#contato">Contato</a>
          </li>
        </ul>
      </nav>
      <button id="theme-toggle" className="btn-theme" onClick={toggleTheme}>
        {isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
    </header>
  );
};

export default Header;
