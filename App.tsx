import React, { useState, useMemo } from 'react';
import { Task, FilterStatus, SubTask } from './types';
import { TaskInput } from './components/TaskInput';
import { TaskList } from './components/TaskList';
import { FilterControls } from './components/FilterControls';
import { EditTaskModal } from './components/EditTaskModal';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterStatus>(FilterStatus.ALL);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleAddTask = (text: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      subTasks: []
    };
    setTasks([newTask, ...tasks]);
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleToggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };
  
  const handleStartEditTask = (id: string) => {
    const taskToEdit = tasks.find(task => task.id === id);
    if (taskToEdit) {
        setEditingTask(taskToEdit);
    }
  }

  const handleSaveTask = (id: string, newText: string) => {
    setTasks(tasks.map(task => task.id === id ? {...task, text: newText} : task));
    setEditingTask(null);
  }

  const handleAddSubTasks = (id: string, subTaskTexts: string[]) => {
    const newSubTasks: SubTask[] = subTaskTexts.map(text => ({
      id: crypto.randomUUID(),
      text,
      completed: false
    }));

    setTasks(tasks.map(task => {
      if (task.id === id) {
        return {
          ...task,
          subTasks: [...(task.subTasks || []), ...newSubTasks]
        }
      }
      return task;
    }));
  };

  const handleToggleSubTask = (taskId: string, subTaskId: string) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        return {
          ...task,
          subTasks: (task.subTasks || []).map(sub => 
            sub.id === subTaskId ? {...sub, completed: !sub.completed} : sub
          )
        }
      }
      return task;
    }));
  };

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case FilterStatus.ACTIVE:
        return tasks.filter((task) => !task.completed);
      case FilterStatus.COMPLETED:
        return tasks.filter((task) => task.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  return (
    <div className="min-h-screen font-sans">
        <header className="bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10 py-6">
            <div className="max-w-2xl mx-auto px-4">
                <div className="flex items-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                    <h1 className="text-3xl font-bold text-slate-100">Task Manager</h1>
                </div>
                <p className="text-slate-400 mt-1">Your intelligent assistant for getting things done.</p>
            </div>
        </header>

        <main className="max-w-2xl mx-auto p-4">
            <TaskInput onAddTask={handleAddTask} />
            <FilterControls activeFilter={filter} onSetFilter={setFilter} />
            <TaskList 
                tasks={filteredTasks} 
                onToggleTask={handleToggleTask} 
                onDeleteTask={handleDeleteTask}
                onEditTask={handleStartEditTask}
                onAddSubTasks={handleAddSubTasks}
                onToggleSubTask={handleToggleSubTask}
            />
        </main>
        
        <EditTaskModal 
            task={editingTask}
            onClose={() => setEditingTask(null)}
            onSave={handleSaveTask}
        />

        <footer className="text-center py-6 text-sm text-slate-500">
            <p>Powered by React and Tailwind CSS.</p>
        </footer>
    </div>
  );
};

export default App;