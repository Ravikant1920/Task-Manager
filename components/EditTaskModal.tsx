
import React, { useState, useEffect } from 'react';
import { Task } from '../types';

interface EditTaskModalProps {
    task: Task | null;
    onClose: () => void;
    onSave: (id: string, newText: string) => void;
}

export const EditTaskModal: React.FC<EditTaskModalProps> = ({ task, onClose, onSave }) => {
    const [text, setText] = useState('');

    useEffect(() => {
        if (task) {
            setText(task.text);
        }
    }, [task]);

    if (!task) {
        return null;
    }

    const handleSave = () => {
        if (text.trim()) {
            onSave(task.id, text.trim());
        }
    };
    
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSave();
        } else if (e.key === 'Escape') {
            onClose();
        }
    }

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 transition-opacity"
            onClick={onClose}
        >
            <div 
                className="bg-slate-800 rounded-lg shadow-2xl p-6 w-full max-w-md mx-4 transform transition-all scale-95 hover:scale-100 duration-300"
                onClick={(e) => e.stopPropagation()}
                onKeyDown={handleKeyDown}
            >
                <h2 className="text-xl font-bold mb-4 text-sky-400">Edit Task</h2>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    autoFocus
                />
                <div className="flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-slate-600 hover:bg-slate-500 text-white font-semibold rounded-lg transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded-lg transition-colors"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};
   