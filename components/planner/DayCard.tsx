'use client';

import { useState, useEffect, useRef } from 'react';
import { Play, Pause, Square, Edit2, Check } from 'lucide-react';
import { DailyPlan } from '@/lib/hooks/usePlanner';
import TaskList from './TaskList';
import { toast } from '@/lib/utils/toast';

type DayCardProps = {
  dailyPlan: DailyPlan;
  dayLabel: string;
  dateRange: string;
  onToggleTask: (taskId: string, completed: boolean) => void;
  onUpdateHours: (hours: number) => void;
  onAddTask: (taskTitle: string) => Promise<unknown>;
  onDeleteTask: (taskId: string) => void;
};

type TimerState = {
  isRunning: boolean;
  startTime: number | null;
  accumulatedSeconds: number;
};

const formatStudyTime = (hours: number) => {
  if (hours === 0) return '0s';
  
  const totalSeconds = Math.round(hours * 3600);
  
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  
  const parts = [];
  if (hrs > 0) parts.push(`${hrs}h`);
  if (mins > 0) parts.push(`${mins}m`);
  if (secs > 0) parts.push(`${secs}s`);
  
  return parts.length > 0 ? parts.join(' ') : '0s';
};

export default function DayCard({
  dailyPlan,
  dayLabel,
  dateRange,
  onToggleTask,
  onUpdateHours,
  onAddTask,
  onDeleteTask,
}: DayCardProps) {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  
  // Track if user is currently editing (typing in the inputs)
  const [isEditing, setIsEditing] = useState(false);
  
  // Local editable values - only used when user is actively editing
  const [editHours, setEditHours] = useState<string>('');
  const [editMinutes, setEditMinutes] = useState<string>('');

  // Compute display values from dailyPlan.study_hours
  const totalHours = dailyPlan.study_hours || 0;
  const displayHours = Math.floor(totalHours);
  const displayMinutes = Math.round((totalHours - displayHours) * 60);

  // Use edit values if editing, otherwise use computed values
  const localHours = isEditing ? editHours : displayHours.toString();
  const localMinutes = isEditing ? editMinutes : displayMinutes.toString();

  // Lazy initialization - reads from localStorage only once on mount
  const [isRunning, setIsRunning] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    
    try {
      const savedTimerState = localStorage.getItem(`timer-${dailyPlan.id}`);
      if (savedTimerState) {
        const { isRunning: savedIsRunning } = JSON.parse(savedTimerState) as TimerState;
        return savedIsRunning || false;
      }
    } catch (error) {
      console.error('Error loading timer state:', error);
    }
    return false;
  });

  const [elapsedSeconds, setElapsedSeconds] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    
    try {
      const savedTimerState = localStorage.getItem(`timer-${dailyPlan.id}`);
      if (savedTimerState) {
        const { isRunning: savedIsRunning, startTime, accumulatedSeconds } = JSON.parse(savedTimerState) as TimerState;
        
        if (savedIsRunning && startTime) {
          const now = Date.now();
          const additionalSeconds = Math.floor((now - startTime) / 1000);
          return accumulatedSeconds + additionalSeconds;
        } else if (accumulatedSeconds > 0) {
          return accumulatedSeconds;
        }
      }
    } catch (error) {
      console.error('Error loading timer state:', error);
    }
    return 0;
  });

  // Restore startTimeRef after initial render
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    try {
      const savedTimerState = localStorage.getItem(`timer-${dailyPlan.id}`);
      if (savedTimerState) {
        const { startTime } = JSON.parse(savedTimerState) as TimerState;
        if (startTime) {
          startTimeRef.current = startTime;
        }
      }
    } catch (error) {
      console.error('Error restoring startTime:', error);
    }
  }, [dailyPlan.id]);

  // Timer interval effect
  useEffect(() => {
    if (isRunning) {
      if (!startTimeRef.current) {
        startTimeRef.current = Date.now();
      }

      intervalRef.current = setInterval(() => {
        setElapsedSeconds((prev: number) => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  // Save timer state to localStorage whenever it changes
  useEffect(() => {
    const timerState: TimerState = {
      isRunning,
      startTime: startTimeRef.current,
      accumulatedSeconds: elapsedSeconds
    };
    localStorage.setItem(`timer-${dailyPlan.id}`, JSON.stringify(timerState));
  }, [isRunning, elapsedSeconds, dailyPlan.id]);

  const handleStartPause = () => {
    if (isRunning) {
      // Pause
      setIsRunning(false);
      startTimeRef.current = null;
    } else {
      // Start/Resume
      startTimeRef.current = Date.now();
      setIsRunning(true);
    }
  };

  const handleStop = async () => {
    const sessionSeconds = elapsedSeconds;
    
    // Always convert to hours for database storage
    const sessionHours = Math.round((sessionSeconds / 3600) * 100) / 100;
    const currentTotal = dailyPlan.study_hours || 0;
    const newTotal = Math.round((currentTotal + sessionHours) * 100) / 100;
    
    setIsRunning(false);
    startTimeRef.current = null;
    
    try {
      await onUpdateHours(newTotal);
      toast.success('Study session saved!', `Added ${formatStudyTime(sessionHours)} to your total`); 
    } catch (error) {
      console.error('Failed to update hours:', error);
      toast.error('Failed to save session', 'Please try again');
    }
    
    setElapsedSeconds(0);
    localStorage.removeItem(`timer-${dailyPlan.id}`);
  };

  const handleTimeFocus = () => {
    // When user starts editing, initialize edit values with current display values
    setIsEditing(true);
    setEditHours(displayHours.toString());
    setEditMinutes(displayMinutes.toString());
  };

  const handleTimeBlur = () => {
    const hours = parseInt(editHours) || 0;
    const minutes = parseInt(editMinutes) || 0;
    
    // Convert to decimal hours
    const totalHours = hours + (minutes / 60);
    const roundedHours = Math.round(totalHours * 100) / 100;
    
    if (roundedHours !== dailyPlan.study_hours) {
      onUpdateHours(roundedHours);
    }
    
    setIsEditing(false);
  };

  const handleTimeKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.currentTarget.blur(); // This will trigger handleTimeBlur
    }
  };

  const handleHoursChange = (value: string) => {
    setEditHours(value);
  };

  const handleMinutesChange = (value: string) => {
    const val = parseInt(value) || 0;
    setEditMinutes(Math.min(59, Math.max(0, val)).toString());
  };

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const calculateProgress = () => {
    const completed = dailyPlan.tasks.filter(t => t.completed).length;
    const total = dailyPlan.tasks.length;
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  const progress = calculateProgress();

  const getDayColor = (progress: number) => {
    if (progress === 0) return 'bg-gray-100';
    if (progress < 50) return 'bg-red-100';
    if (progress < 100) return 'bg-yellow-100';
    return 'bg-green-100';
  };

  return (
    <div className={`border-2 border-gray-300 ${getDayColor(progress)} transition-colors`}>
    {/* Day Header */}
      <div className="bg-green-200 border-b-2 border-gray-300 p-3 relative">
        <button
          onClick={() => setIsEditMode(!isEditMode)}
          className={`absolute top-0.5 right-0.5 p-1.5 rounded transition-colors z-10 ${
            isEditMode 
              ? 'bg-blue-600 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
          title={isEditMode ? 'Done Editing' : 'Edit Day'}
        >
          {isEditMode ? (
            <Check className="w-4 h-4" />
          ) : (
            <Edit2 className="w-4 h-4" />
          )}
        </button>
        <div className="flex items-center justify-center mb-1">
          <div className="font-bold text-gray-800">{dayLabel}</div>
        </div>
        <div className="text-xs text-gray-600 text-center">{dateRange}</div>
      </div>

      {/* Progress Circle */}
      <div className="p-6 bg-green-100 flex justify-center">
        <div className="relative w-24 h-24">
          <svg className="w-24 h-24 transform -rotate-90">
            <circle
              cx="48"
              cy="48"
              r="40"
              stroke="#e5e7eb"
              strokeWidth="8"
              fill="none"
            />
            <circle
              cx="48"
              cy="48"
              r="40"
              stroke={progress === 100 ? '#10b981' : progress > 0 ? '#f59e0b' : '#ef4444'}
              strokeWidth="8"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 40}`}
              strokeDashoffset={`${2 * Math.PI * 40 * (1 - progress / 100)}`}
              className="transition-all duration-500"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold text-gray-800">{progress}%</span>
          </div>
        </div>
      </div>

      {/* Tasks Section */}
      <div className="bg-white border-t-2 border-gray-300 p-3">
        <div className="bg-green-200 text-gray-700 border-2 border-gray-300 px-2 py-1 font-semibold text-sm mb-2 flex items-center justify-between">
          <span>Tasks</span>
          <div className="flex items-center gap-1">
            <button
              onClick={handleStartPause}
              className={`p-1 rounded ${
                isRunning 
                  ? 'bg-yellow-600 hover:bg-yellow-700' 
                  : 'bg-green-600 hover:bg-green-700'
              } text-white transition-colors`}
              title={isRunning ? 'Pause Timer' : 'Start Timer'}
            >
              {isRunning ? (
                <Pause className="w-3 h-3" />
              ) : (
                <Play className="w-3 h-3" />
              )}
            </button>
            <button
              onClick={handleStop}
              disabled={elapsedSeconds === 0}
              className="p-1 rounded bg-red-600 hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white transition-colors"
              title="Stop & Save Timer"
            >
              <Square className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Timer Display - Show when timer is active */}
        {elapsedSeconds > 0 && (
          <div className="bg-blue-50 border border-gray-300 px-2 py-1 mb-2 text-center">
            <span className="text-sm font-bold text-gray-800">{formatTime(elapsedSeconds)}</span>
            <div className="text-xs text-gray-600 mt-0.5">
              ≈ {formatStudyTime((elapsedSeconds / 3600))}
            </div>
          </div>
        )}
        
        <TaskList
          tasks={dailyPlan.tasks}
          onToggle={onToggleTask}
          onAdd={onAddTask}
          onDelete={onDeleteTask}
          isEditMode={isEditMode}
        />

        {/* Hours/Minutes Input - Only show in edit mode */}
        {isEditMode && (
          <div className="bg-blue-50 border border-gray-300 p-2 mt-2">
            <label className="text-xs font-semibold text-gray-700 block mb-1">
              Total Study Time: {formatStudyTime(dailyPlan.study_hours || 0)}
            </label>
            <div className="flex items-center gap-2">
              <div className="flex-1">
                <input
                  type="number"
                  min="0"
                  max="24"
                  value={localHours}
                  onChange={(e) => handleHoursChange(e.target.value)}
                  onFocus={handleTimeFocus}
                  onBlur={handleTimeBlur}
                  onKeyDown={handleTimeKeyDown}
                  className="w-full text-gray-700 px-2 py-1 text-sm border-2 border-gray-300 rounded focus:outline-none focus:border-blue-500"
                  placeholder="0"
                />
                <div className="text-xs text-gray-500 mt-0.5 text-center">hours</div>
              </div>
              <div className="text-lg font-bold text-gray-400">:</div>
              <div className="flex-1">
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={localMinutes}
                  onChange={(e) => handleMinutesChange(e.target.value)}
                  onFocus={handleTimeFocus}
                  onBlur={handleTimeBlur}
                  onKeyDown={handleTimeKeyDown}
                  className="w-full text-gray-700 px-2 py-1 text-sm border-2 border-gray-300 rounded focus:outline-none focus:border-blue-500"
                  placeholder="0"
                />
                <div className="text-xs text-gray-500 mt-0.5 text-center">minutes</div>
              </div>
            </div>
            <div className="text-xs text-gray-500 mt-2 text-center">
              Press Enter or click outside to save
            </div>
          </div>
        )}

        {/* Study Time Summary - Always visible */}
        {!isEditMode && dailyPlan.study_hours > 0 && (
          <div className="bg-purple-50 border border-purple-300 p-2 mt-2 text-center">
            <div className="text-[10px] text-gray-600">Study Time</div>
            <div className="text-[10px] font-bold text-purple-600">
              {formatStudyTime(dailyPlan.study_hours)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}