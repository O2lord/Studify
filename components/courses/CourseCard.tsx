'use client';

import { BookOpen, Calendar, CheckSquare, Archive, ArchiveRestore, Trash2 } from 'lucide-react';
import { Course } from '@/lib/hooks/useCourses';

type CourseCardProps = {
  course: Course;
  weekCount: number;
  totalTasks: number;
  completedTasks: number;
  onClick: () => void;
  onArchive?: () => void;
  onUnarchive?: () => void;
  onDelete?: () => void;
};

export default function CourseCard({
  course,
  weekCount,
  totalTasks,
  completedTasks,
  onClick,
  onArchive,
  onUnarchive,
  onDelete,
}: CourseCardProps) {
  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div
      className="border-2 border-gray-300 bg-white hover:shadow-lg transition-all cursor-pointer group"
      onClick={onClick}
    >
      {/* Course Header */}
      <div 
        className="p-4 border-b-2 border-gray-300"
        style={{ backgroundColor: `${course.color}20` }}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <BookOpen 
                className="w-5 h-5" 
                style={{ color: course.color }}
              />
              <h3 className="font-bold text-lg text-gray-800">{course.course_name}</h3>
            </div>
            {/* Removed course_code display */}
          </div>
          
          {/* Action buttons - show on hover */}
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            {onArchive && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onArchive();
                }}
                className="p-1.5 bg-yellow-600 hover:bg-yellow-700 text-white rounded transition-colors"
                title="Archive course"
              >
                <Archive className="w-4 h-4" />
              </button>
            )}
            {onUnarchive && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onUnarchive();
                }}
                className="p-1.5 bg-green-600 hover:bg-green-700 text-white rounded transition-colors"
                title="Restore course"
              >
                <ArchiveRestore className="w-4 h-4" />
              </button>
            )}
            {onDelete && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete();
                }}
                className="p-1.5 bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
                title="Delete course"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Course Stats */}
      <div className="p-4">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-blue-50 border border-gray-300 p-3">
            <div className="flex items-center gap-2 mb-1">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-semibold text-gray-600">WEEKS</span>
            </div>
            <div className="text-2xl font-bold text-blue-600">{weekCount}</div>
          </div>

          <div className="bg-green-50 border border-gray-300 p-3">
            <div className="flex items-center gap-2 mb-1">
              <CheckSquare className="w-4 h-4 text-green-600" />
              <span className="text-xs font-semibold text-gray-600">TASKS</span>
            </div>
            <div className="text-2xl font-bold text-green-600">
              {completedTasks}/{totalTasks}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        {totalTasks > 0 && (
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-gray-600">PROGRESS</span>
              <span className="text-xs font-bold text-gray-800">{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded">
              <div
                className="h-2 rounded transition-all duration-300"
                style={{
                  width: `${progress}%`,
                  backgroundColor: course.color,
                }}
              />
            </div>
          </div>
        )}

        {course.description && (
          <p className="text-sm text-gray-600 mt-3 line-clamp-2">
            {course.description}
          </p>
        )}
      </div>
    </div>
  );
}
