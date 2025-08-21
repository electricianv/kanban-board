import React from 'react';
import { IColumn, } from '../../mock-data';
import Column from '../Column/Column';
import styles from './Main.module.css';

interface MainProps {
  columns: IColumn[];
  onAddTask: (columnTitle: string, taskName: string) => void;
  onMoveTask: (taskId: string, sourceColumnTitle: string, destColumnTitle:string) => void;
}

const Main: React.FC<MainProps> = ({ columns, onAddTask, onMoveTask }) => {
  return (
    <main className={styles.main}>
      {columns.map((column, index) => {
        // Находим задачи из предыдущей колонки. Для первой колонки (Backlog) их нет.
        const prevColumnTasks = index > 0 ? columns[index - 1].issues : [];
        
        return (
          <Column 
            key={column.title} 
            column={column}
            prevColumnTasks={prevColumnTasks} // Передаем задачи предыдущей колонки
            onAddTask={onAddTask} 
            onMoveTask={onMoveTask}
          />
        )
      })}
    </main>
  );
};

export default Main;