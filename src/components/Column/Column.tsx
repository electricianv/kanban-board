import React, { useState } from 'react';
import { IColumn, ITask } from '../../mock-data';
import Task from '../Task/Task';
import styles from './Column.module.css';

interface ColumnProps {
  column: IColumn;
  prevColumnTasks: ITask[];
  onAddTask: (columnTitle: string, taskName:string) => void;
  onMoveTask: (taskId: string, sourceColumnTitle: string, destColumnTitle: string) => void;
}

const Column: React.FC<ColumnProps> = ({ column, prevColumnTasks, onAddTask, onMoveTask }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [taskName, setTaskName] = useState('');

  const handleAddTaskClick = () => {
    if (taskName.trim() !== '') {
      onAddTask(column.title, taskName.trim());
      setTaskName('');
      setIsAdding(false);
    }
  };
  
  const handleSelectTask = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const taskId = e.target.value;
    if (taskId) {
      const prevColumnTitle = 
        column.title === 'Ready' ? 'Backlog' :
        column.title === 'In Progress' ? 'Ready' : 'In Progress';
      onMoveTask(taskId, prevColumnTitle, column.title);
    }
    setIsAdding(false);
  };

  const canAddTask = column.title === 'Backlog';
  const canMoveTask = ['Ready', 'In Progress', 'Finished'].includes(column.title);
  const isButtonDisabled = canMoveTask && prevColumnTasks.length === 0;

  return (
    <div className={styles.column}>
      <h2 className={styles.title}>{column.title}</h2>
      {column.issues.map(task => (
        <Task key={task.id} task={task} />
      ))}

      {isAdding ? (
        canAddTask ? (
          <div className={styles.addForm}>
            <input
              type="text"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              placeholder="New task title..."
              className={styles.input}
              autoFocus
            />
            <button onClick={handleAddTaskClick} className={styles.submitButton}>Submit</button>
          </div>
        ) : (
          <select className={styles.select} onChange={handleSelectTask} defaultValue="">
            <option value="" disabled>Select a task</option>
            {prevColumnTasks.map(task => (
              <option key={task.id} value={task.id}>{task.name}</option>
            ))}
          </select>
        )
      ) : (
        <button 
          onClick={() => setIsAdding(true)} 
          className={styles.addButton}
          disabled={isButtonDisabled}
        >
          + Add card
        </button>
      )}
    </div>
  );
};

export default Column;