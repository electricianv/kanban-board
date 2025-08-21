import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Main from './components/Main/Main';
import TaskDetailsPage from './pages/TaskDetailsPage/TaskDetailsPage';
import { dataMock, IColumn, ITask } from './mock-data';

const APP_STORAGE_KEY = 'kanban-board-data';

function App() {
  const getInitialState = (): IColumn[] => {
    try {
      const savedData = localStorage.getItem(APP_STORAGE_KEY);
      return savedData ? JSON.parse(savedData) : dataMock;
    } catch (error) {
      console.error("Failed to parse data from localStorage", error);
      return dataMock;
    }
  };

  const [columns, setColumns] = useState<IColumn[]>(getInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(columns));
    } catch (error) {
      console.error("Failed to save data to localStorage", error);
    }
  }, [columns]);

  const handleAddTask = (columnTitle: string, taskName: string) => {
    const newTask: ITask = {
      id: `task-${Date.now()}`,
      name: taskName,
    };
    const newColumns = columns.map(column => {
      if (column.title === columnTitle) {
        return { ...column, issues: [...column.issues, newTask] };
      }
      return column;
    });
    setColumns(newColumns);
  };

  const handleMoveTask = (taskId: string, sourceColumnTitle: string, destColumnTitle: string) => {
    let taskToMove: ITask | undefined;

    const tempColumns = columns.map(column => {
      if (column.title === sourceColumnTitle) {
        taskToMove = column.issues.find(task => task.id === taskId);
        return { ...column, issues: column.issues.filter(task => task.id !== taskId) };
      }
      return column;
    });

    if (!taskToMove) return;

    const finalColumns = tempColumns.map(column => {
      if (column.title === destColumnTitle) {
        return { ...column, issues: [...column.issues, taskToMove!] };
      }
      return column;
    });

    setColumns(finalColumns);
  };

  const handleUpdateTaskDescription = (taskId: string, description: string) => {
    const newColumns = columns.map(column => ({
        ...column,
        issues: column.issues.map(task => 
            task.id === taskId ? { ...task, description } : task
        )
    }));
    setColumns(newColumns);
  };

  const backlogColumn = columns.find(col => col.title === 'Backlog');
  const finishedColumn = columns.find(col => col.title === 'Finished');

  const activeTasksCount = backlogColumn ? backlogColumn.issues.length : 0;
  const finishedTasksCount = finishedColumn ? finishedColumn.issues.length : 0;

  return (
    <Router>
      <div className="app">
        <Header />
        <Routes>
          <Route path="/" element={
            <Main 
              columns={columns} 
              onAddTask={handleAddTask}
              onMoveTask={handleMoveTask}
            />
          } />
          <Route path="/tasks/:taskId" element={
            <TaskDetailsPage 
              columns={columns} 
              onUpdateDescription={handleUpdateTaskDescription} 
            />
          } />
        </Routes>
        <Footer activeTasks={activeTasksCount} finishedTasks={finishedTasksCount} />
      </div>
    </Router>
  );
}

export default App;
