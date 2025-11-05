
import React from 'react';
import { SubTask } from '../types';

interface SubTaskListProps {
  subTasks: SubTask[];
  onToggleSubTask: (subTaskId: string) => void;
}

export const SubTaskList: React.FC<SubTaskListProps> = ({ subTasks, onToggleSubTask }) => {
  if (!subTasks || subTasks.length === 0) {
    return null;
  }

  return (
    <div className="mt-3 ml-8 pl-4 border-l-2 border-slate-700 space-y-2">
      {subTasks.map((subTask) => (
        <div key={subTask.id} className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={subTask.completed}
            onChange={() => onToggleSubTask(subTask.id)}
            className="h-4 w-4 rounded bg-slate-700 border-slate-600 text-sky-500 focus:ring-sky-500 cursor-pointer"
          />
          <span className={`text-sm ${subTask.completed ? 'line-through text-slate-500' : 'text-slate-300'}`}>
            {subTask.text}
          </span>
        </div>
      ))}
    </div>
  );
};
   