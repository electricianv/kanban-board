import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import styles from './TaskDetailsPage.module.css';
import { IColumn, } from '../../mock-data';

interface TaskDetailsPageProps {
  columns: IColumn[];
  onUpdateDescription: (taskId: string, description: string) => void;
}

const TaskDetailsPage: React.FC<TaskDetailsPageProps> = ({ columns, onUpdateDescription }) => {
  const { taskId } = useParams<{ taskId: string }>();

  // useMemo кэширует результат поиска, чтобы не искать задачу при каждом рендере
  const task = useMemo(() => 
    columns.flatMap(column => column.issues).find(issue => issue.id === taskId),
    [columns, taskId]
  );

  const [isEditing, setIsEditing] = useState(false);
  const [description, setDescription] = useState(task?.description || '');

  const handleSave = () => {
    if (task) {
      onUpdateDescription(task.id, description);
    }
    setIsEditing(false);
  };

  if (!task) {
    return (
      <div className={styles.page}>
        <div className={styles.header}>
          <h1>Task Not Found</h1>
          <Link to="/" className={styles.closeButton}>×</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>{task.name}</h1>
        <Link to="/" className={styles.closeButton}>×</Link>
      </div>
      <div className={styles.description}>
        {isEditing ? (
          <textarea
            className={styles.textarea}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            autoFocus
          />
        ) : (
          <p onClick={() => setIsEditing(true)}>
            {task.description || "This task has no description. Click to add one."}
          </p>
        )}
        {isEditing && (
          <button onClick={handleSave} className={styles.saveButton}>Save</button>
        )}
      </div>
    </div>
  );
};

export default TaskDetailsPage;
