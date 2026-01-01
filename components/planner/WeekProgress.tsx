'use client';

import { StudyWeek } from '@/lib/hooks/usePlanner';

type WeekProgressProps = {
  week: StudyWeek;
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

// Simple Line Graph Component with error handling
function LineGraph({ data, labels }: { data: number[]; labels: string[] }) {
  const width = 100;
  const height = 100;
  const padding = 5;
  const graphWidth = width - padding * 2;
  const graphHeight = height - padding * 2;
  
  // Handle empty data
  if (!data || data.length === 0) {
    return (
      <svg 
        viewBox={`0 0 ${width} ${height}`} 
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        <text x="50" y="50" textAnchor="middle" className="text-xs fill-gray-400">
          No data
        </text>
      </svg>
    );
  }
  
  // Calculate points
  const points = data.map((value, index) => {
    const x = padding + (data.length > 1 ? (index / (data.length - 1)) * graphWidth : graphWidth / 2);
    const y = padding + graphHeight - (value / 100) * graphHeight;
    return { x, y };
  });
  
  // Handle single data point
  if (points.length === 1) {
    return (
      <svg 
        viewBox={`0 0 ${width} ${height}`} 
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        <circle
          cx={points[0].x}
          cy={points[0].y}
          r="2"
          fill="#3B82F6"
        >
          <title>{`${labels[0]}: ${data[0]}%`}</title>
        </circle>
      </svg>
    );
  }
  
  // Create path with smooth curves using cubic bezier
  let pathD = `M ${points[0].x} ${points[0].y}`;
  
  for (let i = 0; i < points.length - 1; i++) {
    const current = points[i];
    const next = points[i + 1];
    const midX = (current.x + next.x) / 2;
    
    // Cubic bezier for smooth curves
    pathD += ` C ${midX} ${current.y}, ${midX} ${next.y}, ${next.x} ${next.y}`;
  }
  
  return (
    <svg 
      viewBox={`0 0 ${width} ${height}`} 
      className="w-full h-full"
      preserveAspectRatio="none"
    >
      <path
        d={pathD}
        stroke="#3B82F6"
        strokeWidth="1"
        fill="none"
        vectorEffect="non-scaling-stroke"
      >
        <title>
          {labels.map((label, i) => `${label}: ${data[i]}%`).join(', ')}
        </title>
      </path>
    </svg>
  );
}

export default function WeekProgress({ week }: WeekProgressProps) {
  const calculateProgress = () => {
    let totalCompleted = 0;
    let totalTasks = 0;
    
    week.daily_plans.forEach((plan) => {
      totalCompleted += plan.tasks.filter(t => t.completed).length;
      totalTasks += plan.tasks.length;
    });
    
    return totalTasks > 0 ? Math.round((totalCompleted / totalTasks) * 100) : 0;
  };

  const calculateTotalHours = () => {
    return week.daily_plans.reduce((sum, plan) => sum + (plan.study_hours || 0), 0);
  };

  const calculateDailyProgress = () => {
    return week.daily_plans.map((plan) => {
      const completed = plan.tasks.filter(t => t.completed).length;
      const total = plan.tasks.length;
      return total > 0 ? Math.round((completed / total) * 100) : 0;
    });
  };

  const progress = calculateProgress();
  const totalHours = calculateTotalHours();
  const totalTimeFormatted = formatStudyTime(totalHours);
  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const dailyProgress = calculateDailyProgress();

  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Weekly Progress Line Graph */}
      <div className="border-2 border-gray-300 p-4 bg-white">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm text-gray-600 font-semibold">WEEKLY PROGRESS</div>
          <div className="text-3xl font-bold text-blue-600">{progress}%</div>
        </div>
        
        {/* Line Graph Container */}
        <div className="relative bg-gray-50 border border-gray-200 rounded p-4">
          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-500 pr-2 py-4">
            <span>100%</span>
            <span>75%</span>
            <span>50%</span>
            <span>25%</span>
            <span>0%</span>
          </div>
          
          {/* Grid lines */}
          <div className="absolute left-12 right-4 top-4 bottom-8 pointer-events-none">
            {[0, 1, 2, 3, 4].map((i) => (
              <div 
                key={i} 
                className="absolute left-0 right-0 border-t border-gray-300 border-dashed"
                style={{ top: `${i * 25}%` }}
              />
            ))}
          </div>
          
          {/* Graph */}
          <div className="ml-12 mr-4 mb-8 h-32">
            <LineGraph data={dailyProgress} labels={days} />
          </div>
        </div>

        {/* Day labels */}
        <div className="grid grid-cols-7 gap-1 mt-2 ml-12 mr-4">
          {days.map((day) => (
            <div key={day} className="text-center text-xs text-gray-600 font-semibold">
              {day}
            </div>
          ))}
        </div>
      </div>

      {/* Total Study Time - Bar Chart */}
      <div className="border-2 border-gray-300 p-4 bg-white">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm text-gray-600 font-semibold">TOTAL STUDY TIME</div>
          <div className="text-3xl font-bold text-green-600">{totalTimeFormatted}</div>
        </div>
        
        {/* Bar Chart Container */}
        <div className="relative bg-gray-50 border border-gray-200 rounded p-4">
          {/* Find max hours for scaling */}
          {(() => {
            const maxHours = Math.max(...week.daily_plans.map(p => p.study_hours || 0), 1);
            
            return (
              <>
                {/* Y-axis guide lines */}
                <div className="absolute left-0 right-4 top-4 bottom-8 pointer-events-none">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div 
                      key={i} 
                      className="absolute left-0 right-0 border-t border-gray-300 border-dashed"
                      style={{ top: `${i * 25}%` }}
                    />
                  ))}
                </div>
                
                {/* Bar Chart */}
                <div className="flex items-end justify-between gap-2 h-32 relative">
                  {week.daily_plans.map((plan, index) => {
                    const hours = plan.study_hours || 0;
                    const heightPercent = maxHours > 0 ? (hours / maxHours) * 100 : 0;
                    const timeFormatted = formatStudyTime(hours);
                    
                    return (
                      <div key={plan.id} className="flex-1 flex flex-col items-center justify-end h-full">
                        {/* Bar */}
                        <div 
                          className={`w-full rounded-t transition-all duration-300 ${
                            hours > 0 ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-200'
                          }`}
                          style={{ height: `${heightPercent}%` }}
                          title={`${days[index]}: ${timeFormatted}`}
                        >
                          {/* Value on top of bar */}
                          {hours > 0 && (
                            <div className="text-[10px] font-bold text-white text-center pt-1">
                              {timeFormatted}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            );
          })()}
        </div>

        {/* Day labels */}
        <div className="grid grid-cols-7 gap-2 mt-2">
          {days.map((day) => (
            <div key={day} className="text-center text-xs text-gray-600 font-semibold">
              {day}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}