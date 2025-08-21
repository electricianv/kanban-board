import React from 'react';
import { Link } from 'react-router-dom'; // Импортируем Link
import { ITask } from '../../mock-data';
import styles from './Task.module.css';

interface TaskProps {
  task: ITask;
}

const Task: React.FC<TaskProps> = ({ task }) => {
  return (
    // Оборачиваем div в Link, который ведет на нужный URL
    <Link to={`/tasks/${task.id}`} className={styles.taskLink}>
      <div className={styles.task}>
        {task.name}
      </div>
    </Link>
  );
};

export default Task;