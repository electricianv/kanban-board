import React from 'react';
import styles from './Footer.module.css';

// Описываем пропсы, которые компонент ожидает получить
interface FooterProps {
  activeTasks: number;
  finishedTasks: number;
}

const Footer: React.FC<FooterProps> = ({ activeTasks, finishedTasks }) => {
  return (
    <footer className={styles.footer}>
      <div>
        {/* Используем пропсы вместо заглушек */}
        <span>Active tasks: {activeTasks}</span>
        <span className={styles.finishedTasks}>Finished tasks: {finishedTasks}</span>
      </div>
      <div>Kanban board by Vasil, 2025</div>
    </footer>
  );
};

export default Footer;