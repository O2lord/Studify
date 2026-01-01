'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { toast } from '@/lib/utils/toast';

type AddCourseFormProps = {
  onAddCourse: (data: {
    course_name: string;
    color?: string;
    description?: string;
  }) => Promise<void>;
  onSuccess?: () => void;
};

const PRESET_COLORS = [
  '#3B82F6', // Blue
  '#10B981', // Green
  '#F59E0B', // Yellow
  '#EF4444', // Red
  '#8B5CF6', // Purple
  '#EC4899', // Pink
  '#14B8A6', // Teal
  '#F97316', // Orange
];

export default function AddCourseForm({ onAddCourse, onSuccess }: AddCourseFormProps) {
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [courseName, setCourseName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedColor, setSelectedColor] = useState(PRESET_COLORS[0]);

  const handleSubmit = async () => {
    if (!courseName.trim()) {
      toast.error('Course name required', 'Please enter a course name');
      return;
    }
    
    setLoading(true);

    try {
      await onAddCourse({
        course_name: courseName.trim(),
        color: selectedColor,
        description: description.trim() || undefined,
      });

      // Reset form
      setCourseName('');
      setDescription('');
      setSelectedColor(PRESET_COLORS[0]);
      setShowForm(false);

      // Show success toast
      toast.success('Course added successfully!', 'You can now add study weeks to this course');

      // Call success callback if provided
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error('Error adding course:', error);
      toast.error('Failed to add course', 'Please try again');
    } finally {
      setLoading(false);
    }
  };

  if (!showForm) {
    return (
      <button
        onClick={() => setShowForm(true)}
        className="w-full border-2 border-dashed border-gray-300 bg-white hover:border-blue-400 hover:bg-blue-50 p-8 transition-all flex flex-col items-center justify-center gap-2 group"
      >
        <Plus className="w-8 h-8 text-gray-400 group-hover:text-blue-600 transition-colors" />
        <span className="font-semibold text-gray-600 group-hover:text-blue-600 transition-colors">
          Add New Course
        </span>
      </button>
    );
  }

  return (
    <div className="border-2 border-gray-300 bg-white p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-xl text-gray-800">Add New Course</h3>
        <button
          onClick={() => {
            setShowForm(false);
            setCourseName('');
            setDescription('');
            setSelectedColor(PRESET_COLORS[0]);
          }}
          className="text-gray-500 hover:text-gray-700"
          disabled={loading}
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Course Name *
          </label>
          <input
            type="text"
            value={courseName}
            onChange={(e) => setCourseName(e.target.value)}
            disabled={loading}
            className="w-full text-gray-500 px-3 py-2 border-2 border-gray-300 focus:outline-none focus:border-blue-500 disabled:bg-gray-100"
            placeholder="e.g., Human Anatomy"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={loading}
            rows={3}
            className="w-full text-gray-500 px-3 py-2 border-2 border-gray-300 focus:outline-none focus:border-blue-500 resize-none disabled:bg-gray-100"
            placeholder="Brief description of the course..."
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Color Theme
          </label>
          <div className="grid grid-cols-8 gap-2">
            {PRESET_COLORS.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setSelectedColor(color)}
                disabled={loading}
                className={`w-10 h-10 rounded border-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                  selectedColor === color
                    ? 'border-gray-800 scale-110'
                    : 'border-gray-300 hover:scale-105'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <button
            onClick={handleSubmit}
            disabled={loading || !courseName.trim()}
            className="flex-1 bg-blue-600 text-white py-2 font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Adding...' : 'Add Course'}
          </button>
          <button
            onClick={() => {
              setShowForm(false);
              setCourseName('');
              setDescription('');
              setSelectedColor(PRESET_COLORS[0]);
            }}
            disabled={loading}
            className="flex-1 bg-gray-300 text-gray-700 py-2 font-semibold hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}