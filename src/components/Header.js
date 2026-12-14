import React from "react";

export default function Header({ onNavigate }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          href="#home"
          className="brand-logo"
          aria-label="Little Lemon Home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("booking");
          }}
        >
          <span className="lemon-badge" aria-hidden="true">🍋</span>
          <span className="brand-text">LITTLE LEMON</span>
        </a>

        <nav aria-label="Primary Navigation">
          <ul className="nav-list">
            <li>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("booking");
                }}
              >
                Home
              </a>
            </li>
            <li>
              <a href="#menu">Menu</a>
            </li>
            <li>
              <a
                href="#reservations"
                className="active-link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("booking");
                }}
              >
                Reservations
              </a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}