
import React, { useState } from 'react';
import { Task } from '../types';
import { suggestSubTasks } from '../services/geminiService';
import { SubTaskList } from './SubTaskList';

interface TaskItemProps {
  task: Task;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onEditTask: (id: string) => void;
  onAddSubTasks: (id: string, subTasks: string[]) => void;
  onToggleSubTask: (taskId: string, subTaskId: string) => void;
}

const EditIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z" /></svg>
);
const DeleteIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
);
const SuggestIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707.707M12 21v-1m0-16a8 8 0 100 16 8 8 0 000-16z" /></svg>
);
const LoadingIcon = () => (
    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
);


export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggleTask, onDeleteTask, onEditTask, onAddSubTasks, onToggleSubTask }) => {
    const [isSuggesting, setIsSuggesting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSuggestSubTasks = async () => {
        setIsSuggesting(true);
        setError(null);
        try {
            const subTasks = await suggestSubTasks(task.text);
            onAddSubTasks(task.id, subTasks);
        } catch (err) {
            setError('Could not get suggestions.');
        } finally {
            setIsSuggesting(false);
        }
    };

    return (
        <li className="bg-slate-800 p-4 rounded-lg shadow-md transition-all duration-300 hover:bg-slate-700/50">
            <div className="flex items-center gap-4">
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggleTask(task.id)}
                    className="h-5 w-5 rounded-full bg-slate-700 border-slate-600 text-sky-500 focus:ring-sky-500 cursor-pointer"
                />
                <span className={`flex-grow ${task.completed ? 'line-through text-slate-500' : 'text-slate-100'}`}>
                    {task.text}
                </span>
                <div className="flex items-center gap-2">
                     <button onClick={handleSuggestSubTasks} disabled={isSuggesting} className="p-2 text-slate-400 hover:text-sky-400 disabled:text-slate-600 disabled:cursor-wait transition-colors duration-200">
                        {isSuggesting ? <LoadingIcon /> : <SuggestIcon />}
                    </button>
                    <button onClick={() => onEditTask(task.id)} className="p-2 text-slate-400 hover:text-green-400 transition-colors duration-200">
                        <EditIcon />
                    </button>
                    <button onClick={() => onDeleteTask(task.id)} className="p-2 text-slate-400 hover:text-red-400 transition-colors duration-200">
                        <DeleteIcon />
                    </button>
                </div>
            </div>
            {error && <p className="text-red-500 text-xs mt-2 ml-10">{error}</p>}
            <SubTaskList 
              subTasks={task.subTasks || []} 
              onToggleSubTask={(subTaskId) => onToggleSubTask(task.id, subTaskId)}
            />
        </li>
    );
};

   