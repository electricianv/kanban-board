import React, { useState } from 'react';
import styles from './Header.module.css';
import avatar from './user-avatar.png'; // Мы добавим это изображение

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <h1>Awesome Kanban Board</h1>
      <div className={styles.profile} onClick={() => setIsMenuOpen(!isMenuOpen)}>
        <img src={avatar} alt="User Avatar" className={styles.avatar} />
        <span className={`${styles.arrow} ${isMenuOpen ? styles.arrowUp : ''}`}>▼</span>
        {isMenuOpen && (
          <div className={styles.dropdown}>
            <a href="#profile">Profile</a>
            <a href="#logout">Log Out</a>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;