'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { toast } from '@/lib/utils/toast';

type WeekManagerProps = {
  onAddWeek: (data: {
    week_number: number;
    week_title: string;
    start_date: string;
    end_date: string;
  }) => Promise<void>;
  nextWeekNumber: number;
  lastWeekEndDate?: string;
};

export default function WeekManager({ onAddWeek, nextWeekNumber, lastWeekEndDate }: WeekManagerProps) {
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [weekTitle, setWeekTitle] = useState('');
  
  // Calculate default start date: day after last week's end date, or today
  const getDefaultStartDate = () => {
    if (lastWeekEndDate) {
      const nextDay = new Date(lastWeekEndDate);
      nextDay.setDate(nextDay.getDate() + 1);
      return nextDay.toISOString().split('T')[0];
    }
    return new Date().toISOString().split('T')[0];
  };
  
  const [startDate, setStartDate] = useState(getDefaultStartDate());
  const [numberOfWeeks, setNumberOfWeeks] = useState(1);
  
  // Update start date when form is shown or lastWeekEndDate changes
  const handleShowForm = () => {
    setStartDate(getDefaultStartDate());
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const currentStartDate = new Date(startDate);
      
      // Parse custom titles if provided
      const customTitles = weekTitle.trim().length > 0 
        ? weekTitle.split(',').map(t => t.trim()).filter(t => t.length > 0)
        : [];
      
      // Add multiple weeks
      for (let i = 0; i < numberOfWeeks; i++) {
        const weekNum = nextWeekNumber + i;
        const currentEndDate = new Date(currentStartDate);
        currentEndDate.setDate(currentEndDate.getDate() + 6); // 7 days total (start day + 6)
        
        // Use custom title if available, otherwise default to "Week N"
        let title;
        if (customTitles.length > 0) {
          // If we have custom titles, use them in order (cycling if needed)
          title = customTitles[i % customTitles.length];
        } else {
          // Use default naming
          title = `Week ${weekNum}`;
        }
        
        await onAddWeek({
          week_number: weekNum,
          week_title: title,
          start_date: currentStartDate.toISOString().split('T')[0],
          end_date: currentEndDate.toISOString().split('T')[0],
        });
        
        // Move to next week (7 days from current start)
        currentStartDate.setDate(currentStartDate.getDate() + 7);
      }

      toast.success(
      `${numberOfWeeks} week${numberOfWeeks > 1 ? 's' : ''} added!`, 
      'You can now start adding tasks'
    );

      // Reset form
      setWeekTitle('');
      setStartDate(getDefaultStartDate());
      setNumberOfWeeks(1);
      setShowForm(false);
    } catch (error) {
      console.error('Error adding week(s):', error);
      toast.error('Failed to add week(s)', 'Please try again'); 
    } finally {
      setLoading(false);
    }
  };

  if (!showForm) {
    return (
      <button
        onClick={handleShowForm}
        className="px-4 py-2 bg-green-600 text-white rounded border-2 border-green-600 font-semibold hover:bg-green-700 transition-colors flex items-center gap-2"
      >
        <Plus className="w-5 h-5" />
        Add New Week
      </button>
    );
  }

  return (
    <div className="bg-white border-2 border-gray-300 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-lg text-gray-800">Add New Week</h3>
        <button
          onClick={() => setShowForm(false)}
          className="text-gray-500 hover:text-gray-700"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Week Title (Optional)
          </label>
          <input
            type="text"
            value={weekTitle}
            onChange={(e) => setWeekTitle(e.target.value)}
            className="w-full text-gray-500 px-3 py-2 border-2 border-gray-300 focus:outline-none focus:border-blue-500"
            placeholder={numberOfWeeks > 1 
              ? `Enter comma-separated titles (e.g., "6th, 7th") or leave empty`
              : `Leave empty for Week ${nextWeekNumber}`
            }
          />
          <p className="text-xs text-gray-500 mt-1">
            {numberOfWeeks > 1 
              ? 'For multiple weeks: enter comma-separated titles (e.g., "6th, 7th") or leave empty for Week 1, Week 2, etc.' 
              : 'Leave empty to use default name (Week N)'}
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Number of Weeks
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setNumberOfWeeks(Math.max(1, numberOfWeeks - 1))}
              className="px-3 py-2 bg-gray-200 text-gray-700 font-bold hover:bg-gray-300 transition-colors"
            >
              −
            </button>
            <input
              type="number"
              min="1"
              max="20"
              value={numberOfWeeks}
              onChange={(e) => setNumberOfWeeks(Math.max(1, Math.min(20, parseInt(e.target.value) || 1)))}
              className="flex-1 text-center text-gray-500 px-3 py-2 border-2 border-gray-300 focus:outline-none focus:border-blue-500"
            />
            <button
              type="button"
              onClick={() => setNumberOfWeeks(Math.min(20, numberOfWeeks + 1))}
              className="px-3 py-2 bg-gray-200 text-gray-700 font-bold hover:bg-gray-300 transition-colors"
            >
              +
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Add up to 20 weeks at once
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Start Date {numberOfWeeks > 1 && '(First Week)'}
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
            className="w-full text-gray-500 px-3 py-2 border-2 border-gray-300 focus:outline-none focus:border-blue-500"
          />
          {lastWeekEndDate && (
            <p className="text-xs text-green-600 mt-1">
              ✓ Automatically continuing from {new Date(lastWeekEndDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          )}
          {numberOfWeeks > 1 && startDate && (
            <p className="text-xs text-gray-500 mt-1">
              Weeks {nextWeekNumber}–{nextWeekNumber + numberOfWeeks - 1} will span from{' '}
              {new Date(startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} to{' '}
              {new Date(new Date(startDate).getTime() + (numberOfWeeks * 7 - 1) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          )}
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-blue-600 text-white py-2 font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Adding...' : numberOfWeeks > 1 ? `Add ${numberOfWeeks} Weeks` : 'Add Week'}
          </button>
          <button
            type="button"
            onClick={() => setShowForm(false)}
            className="flex-1 bg-gray-300 text-gray-700 py-2 font-semibold hover:bg-gray-400 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}