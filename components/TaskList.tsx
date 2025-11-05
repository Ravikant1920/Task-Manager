
import React from 'react';
import { Task } from '../types';
import { TaskItem } from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onEditTask: (id: string) => void;
  onAddSubTasks: (id: string, subTasks: string[]) => void;
  onToggleSubTask: (taskId: string, subTaskId: string) => void;
}

export const TaskList: React.FC<TaskListProps> = ({ tasks, onToggleTask, onDeleteTask, onEditTask, onAddSubTasks, onToggleSubTask }) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-10 px-4 bg-slate-800/50 rounded-lg">
        <h3 className="text-lg font-semibold text-slate-400">No tasks here!</h3>
        <p className="text-slate-500">Add a new task to get started.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <TaskItem 
            key={task.id} 
            task={task} 
            onToggleTask={onToggleTask} 
            onDeleteTask={onDeleteTask} 
            onEditTask={onEditTask}
            onAddSubTasks={onAddSubTasks}
            onToggleSubTask={onToggleSubTask}
        />
      ))}
    </ul>
  );
};
   