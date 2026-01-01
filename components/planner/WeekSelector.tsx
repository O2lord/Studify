'use client';

import { useState } from 'react';
import { StudyWeek } from '@/lib/hooks/usePlanner';
import { Edit2, X, Check } from 'lucide-react';
import ConfirmDialog from '../ui/ConfirmDialog';
import { toast } from '@/lib/utils/toast';

type WeekSelectorProps = {
  weeks: StudyWeek[];
  currentWeekId: string;
  onWeekChange: (weekId: string) => void;
  onDeleteWeek: (weekId: string) => void;
  onUpdateWeek: (weekId: string, updates: { week_title?: string; start_date?: string; end_date?: string }) => Promise<void>;
};

export default function WeekSelector({ 
  weeks, 
  currentWeekId, 
  onWeekChange, 
  onDeleteWeek,
  onUpdateWeek 
}: WeekSelectorProps) {
  const [deleteConfirm, setDeleteConfirm] = useState<{ weekId: string; weekTitle: string } | null>(null);
  const [editingWeek, setEditingWeek] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editStartDate, setEditStartDate] = useState('');
  const [editEndDate, setEditEndDate] = useState('');

  const handleDeleteClick = (weekId: string, weekTitle: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDeleteConfirm({ weekId, weekTitle });
  };

  const handleConfirmDelete = () => {
    if (deleteConfirm) {
      onDeleteWeek(deleteConfirm.weekId);
      toast.success('Week deleted', `"${deleteConfirm.weekTitle}" has been removed`); 
      setDeleteConfirm(null);
    }
  };

  const handleEditClick = (week: StudyWeek, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingWeek(week.id);
    setEditTitle(week.week_title);
    setEditStartDate(week.start_date);
    setEditEndDate(week.end_date);
  };

  const handleSaveEdit = async (weekId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await onUpdateWeek(weekId, {
        week_title: editTitle,
        start_date: editStartDate,
        end_date: editEndDate,
      });
      toast.success('Week updated!', 'Changes saved successfully'); 
      setEditingWeek(null);
    } catch (error) {
      console.error('Error updating week:', error);
      toast.error('Failed to update week', 'Please try again'); 
    }
  };

  const handleCancelEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingWeek(null);
  };

  return (
    <>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {weeks.map((week) => (
          <div key={week.id} className="relative group">
            {editingWeek === week.id ? (
              <div className="bg-white border-2 border-blue-500 p-3 rounded min-w-[200px]" onClick={(e) => e.stopPropagation()}>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded mb-2 text-gray-600"
                  placeholder="Week title"
                />
                <input
                  type="date"
                  value={editStartDate}
                  onChange={(e) => setEditStartDate(e.target.value)}
                  className="w-full px-2 py-1 text-xs border border-gray-300 rounded mb-1 text-gray-600"
                />
                <input
                  type="date"
                  value={editEndDate}
                  onChange={(e) => setEditEndDate(e.target.value)}
                  className="w-full px-2 py-1 text-xs border border-gray-300 rounded mb-2 text-gray-600"
                />
                <div className="flex gap-1">
                  <button
                    onClick={(e) => handleSaveEdit(week.id, e)}
                    className="flex-1 bg-green-600 text-white rounded p-1 hover:bg-green-700 text-xs"
                  >
                    <Check className="w-4 h-4 mx-auto" />
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="flex-1 bg-gray-300 text-gray-700 rounded p-1 hover:bg-gray-400 text-xs"
                  >
                    <X className="w-4 h-4 mx-auto" />
                  </button>
                </div>
              </div>
            ) : (
              <>
                <button
                  onClick={() => onWeekChange(week.id)}
                  className={`px-4 py-2 rounded border-2 font-semibold whitespace-nowrap transition-all ${
                    currentWeekId === week.id
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                  }`}
                >
                  {week.week_title}
                  <div className="text-xs">
                    {new Date(week.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(week.end_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </div>
                </button>
                
                {/* Edit and Delete buttons - show on hover */}
                <div className="absolute -top-2 -right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => handleEditClick(week, e)}
                    className="bg-blue-600 text-white rounded-full p-1 hover:bg-blue-700"
                    title="Edit week"
                  >
                    <Edit2 className="w-3 h-3" />
                  </button>
                    <button
                      onClick={(e) => handleDeleteClick(week.id, week.week_title, e)}
                      className="bg-red-600 text-white rounded-full p-1 hover:bg-red-700"
                      title="Delete week"
                    >
                      <X className="w-3 h-3" />
                    </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      <ConfirmDialog
        isOpen={!!deleteConfirm}
        title="Delete Week"
        message={`Delete ${deleteConfirm?.weekTitle}? This will permanently delete all tasks and cannot be undone.`}
        confirmText="Delete Week"
        cancelText="Cancel"
        type="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteConfirm(null)}
      />
    </>
  );
}