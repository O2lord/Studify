'use client';

import { useState } from 'react';
import { CheckSquare, Plus, Trash2, BookOpen, Edit3, X } from 'lucide-react';
import { Task } from '@/lib/hooks/usePlanner';
import ConfirmDialog from '../ui/ConfirmDialog';
import TopicBrowser from './TopicBrowser';
import { toast } from '@/lib/utils/toast';

type TaskListProps = {
  tasks: Task[];
  onToggle: (taskId: string, completed: boolean) => void;
  onAdd: (taskTitle: string) => Promise<unknown>;
  onDelete: (taskId: string) => void;
  isEditMode: boolean;
};

export default function TaskList({ tasks, onToggle, onAdd, onDelete, isEditMode }: TaskListProps) {
  const [newTask, setNewTask] = useState('');
  const [showAddTask, setShowAddTask] = useState(false);
  const [showAddOptions, setShowAddOptions] = useState(false);
  const [showTopicBrowser, setShowTopicBrowser] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{ taskId: string; taskTitle: string } | null>(null);

  const handleAddTask = async () => {
    if (newTask.trim() && !isAdding) {
      setIsAdding(true);
      try {
        const taskLines = newTask
          .split('\n')
          .map(line => line.trim())
          .filter(line => line.length > 0);
        
        for (const taskTitle of taskLines) {
          await onAdd(taskTitle);
        }
        toast.success('Tasks added!', `Added ${taskLines.length} task${taskLines.length > 1 ? 's' : ''}`); 
        
        setNewTask('');
        setShowAddTask(false);
        setShowAddOptions(false);
      } catch (error) {
        console.error('Error adding tasks:', error);
        toast.error('Failed to add tasks', 'Please try again');
      } finally {
        setIsAdding(false);
      }
    }
  };

  const handleSelectTopic = async (topicTitle: string) => {
    setIsAdding(true);
    try {
      await onAdd(topicTitle);
      setShowTopicBrowser(false);
      setShowAddOptions(false);
    } catch (error) {
      console.error('Error adding topic:', error);
      toast.error('Failed to add topic', 'Please try again');
    } finally {
      setIsAdding(false);
    }
  };

  const handleDeleteClick = (taskId: string, taskTitle: string) => {
    setDeleteConfirm({ taskId, taskTitle });
  };

  const handleConfirmDelete = () => {
    if (deleteConfirm) {
      onDelete(deleteConfirm.taskId);
      toast.success('Task deleted', `"${deleteConfirm.taskTitle}" has been removed`); 
      setDeleteConfirm(null);
    }
  };

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <>
     <div>
        {/* Completed/Left Section */}
        <div className="grid grid-cols-2 mb-2">
          <div className="bg-green-100 border border-gray-300 p-1.5">
            <div className="text-[10px] text-gray-600 text-center pb-1 border-b border-gray-300 mb-1">Completed</div>
            <div className="text-[10px] font-bold text-gray-800 text-center">{completedCount}</div>
          </div>
          <div className="bg-pink-100 border border-gray-300 border-l-0 p-1.5">
            <div className="text-[10px] text-gray-600 text-center pb-1 border-b border-gray-300 mb-1">Left</div>
            <div className="text-[10px] font-bold text-gray-800 text-center">{tasks.length - completedCount}</div>
          </div>
        </div>

        {/* Task List - Paper style with lines */}
        <div className="border-t border-gray-300">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-center border-b border-gray-300 hover:bg-gray-50 group ${
                task.completed ? 'bg-gray-50' : ''
              }`}
            >
              <span className={`text-xs flex-1 py-1.5 px-2 border-r border-gray-300 ${
                task.completed ? 'line-through text-gray-400' : 'text-gray-700'
              }`}>
                {task.task_title}
              </span>
              
              <div className="flex items-center gap-1 px-1.5 py-1.5">
                {isEditMode && (
                  <button
                    onClick={() => handleDeleteClick(task.id, task.task_title)}
                    className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-3 h-3 text-red-500 hover:text-red-700" />
                  </button>
                )}
                
                <button
                  onClick={() => onToggle(task.id, !task.completed)}
                  className="flex-shrink-0 w-4 h-4 border-2 border-gray-400 rounded flex items-center justify-center hover:border-gray-600 transition-colors"
                >
                  {task.completed && (
                    <CheckSquare className="w-3 h-3 text-green-600" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

    {/* Add Task Section - Only show in edit mode */}
    {isEditMode && (
      <>
        {!showAddOptions && !showAddTask && (
          <button
            onClick={() => setShowAddOptions(true)}
            className="w-full flex items-center justify-center gap-2 py-2 border-2 border-dashed border-gray-300 text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span className="text-xs font-semibold">Add Task</span>
          </button>
        )}
      </>
    )}
    </div>

      {/* Add Options Popup */}
      {showAddOptions && (
        <div className="fixed inset-0 bg-transparent bg-opacity-80 backdrop-blur-sm flex items-center justify-center z-40 p-4">
          <div className="bg-white border-2 border-gray-300 p-6 max-w-md w-full rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-800">How would you like to add tasks?</h3>
              <button
                onClick={() => setShowAddOptions(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-3">
              <button
                onClick={() => {
                  setShowAddOptions(false);
                  setShowTopicBrowser(true);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 bg-purple-50 border-2 border-purple-300 hover:bg-purple-100 transition-colors rounded"
              >
                <BookOpen className="w-5 h-5 text-purple-600" />
                <div className="text-left">
                  <div className="font-semibold text-purple-900">Browse Topics</div>
                  <div className="text-xs text-purple-700">Choose from available lecture topics</div>
                </div>
              </button>

              <button
                onClick={() => {
                  setShowAddOptions(false);
                  setShowAddTask(true);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 bg-blue-50 border-2 border-blue-300 hover:bg-blue-100 transition-colors rounded"
              >
                <Edit3 className="w-5 h-5 text-blue-600" />
                <div className="text-left">
                  <div className="font-semibold text-blue-900">Enter Manually</div>
                  <div className="text-xs text-blue-700">Type your own custom tasks</div>
                </div>
              </button>

              <button
                onClick={() => setShowAddOptions(false)}
                className="w-full px-4 py-2 bg-gray-300 text-gray-700 text-sm font-semibold hover:bg-gray-400 transition-colors rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manual Entry Popup */}
      {showAddTask && (
        <div className="fixed inset-0 bg-transparent bg-opacity-80 backdrop-blur-sm flex items-center justify-center z-40 p-4">
          <div className="bg-white border-2 border-gray-300 p-6 max-w-md w-full rounded-lg">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Add Tasks Manually</h3>
            <textarea
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.ctrlKey && !isAdding) {
                  handleAddTask();
                }
              }}
              placeholder="Enter tasks (one per line)..."
              className="w-full text-gray-700 px-3 py-2 text-sm border-2 border-gray-300 focus:outline-none focus:border-blue-500 resize-none rounded"
              rows={6}
              autoFocus
              disabled={isAdding}
            />
            <div className="text-xs text-gray-500 mt-2 mb-4">
              Press Ctrl+Enter or click Add to save
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleAddTask}
                disabled={isAdding}
                className="flex-1 bg-blue-600 text-white py-2 text-sm font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed rounded"
              >
                {isAdding ? 'Adding...' : 'Add'}
              </button>
              <button
                onClick={() => {
                  setShowAddTask(false);
                  setNewTask('');
                }}
                disabled={isAdding}
                className="flex-1 bg-gray-300 text-gray-700 py-2 text-sm font-semibold hover:bg-gray-400 disabled:cursor-not-allowed rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleteConfirm}
        title="Delete Task"
        message={`Are you sure you want to delete "${deleteConfirm?.taskTitle}"? This action cannot be undone.`}
        confirmText="Delete Task"
        cancelText="Cancel"
        type="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteConfirm(null)}
      />

      {showTopicBrowser && (
        <TopicBrowser
          onSelectTopic={handleSelectTopic}
          onClose={() => {
            setShowTopicBrowser(false);
            setShowAddOptions(false);
          }}
          existingTasks={tasks.map(t => t.task_title)}
        />
      )}
    </>
  );
}