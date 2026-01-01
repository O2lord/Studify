'use client';

import { useState, useEffect } from 'react';
import { useTopics, TopicWithCategory } from '@/lib/hooks/useTopics';
import { X, Search, BookOpen, Filter, Check } from 'lucide-react';
import { toast } from '@/lib/utils/toast';

type TopicBrowserProps = {
  onSelectTopic: (topicTitle: string) => void;
  onClose: () => void;
  specialty?: 'Medicine' | 'Surgery' | 'Both';
  level?: 'M1' | 'M2S2' | 'M3' | 'S3';
  existingTasks?: string[]; // Array of task titles already in the course
};

type CategoryGroup = {
  category: {
    id: string;
    category_name: string;
    color: string;
  };
  topics: TopicWithCategory[];
};

export default function TopicBrowser({ 
  onSelectTopic, 
  onClose, 
  specialty,
  level,
  existingTasks = []
}: TopicBrowserProps) {
  const { categories, topics, loading, error, refetch } = useTopics();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [specialtyFilter, setSpecialtyFilter] = useState<'Medicine' | 'Surgery' | 'Both' | 'All'>(specialty || 'All');
  const [levelFilter, setLevelFilter] = useState<string>(level || 'All');
  const [selectedTopics, setSelectedTopics] = useState<Set<string>>(new Set());
  const [collapsedCategories, setCollapsedCategories] = useState<Set<string>>(new Set());

  // Filter topics based on search and filters
  const filteredTopics = topics.filter(topic => {
    const matchesSearch = topic.topic_title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || topic.category_id === selectedCategory;
    const matchesSpecialty = specialtyFilter === 'All' || 
                             topic.specialty === specialtyFilter || 
                             topic.specialty === 'Both';
    const matchesLevel = levelFilter === 'All' || 
                        topic.level === levelFilter || 
                        topic.level === 'All';
    
    return matchesSearch && matchesCategory && matchesSpecialty && matchesLevel;
  });

  // Group topics by category
  const topicsByCategory = filteredTopics.reduce((acc, topic) => {
  const categoryName = topic.category.category_name;
  if (!acc[categoryName]) {
    acc[categoryName] = {
      category: topic.category,
      topics: []
    };
  }
  acc[categoryName].topics.push(topic);
  return acc;
}, {} as Record<string, CategoryGroup>);

  const handleToggleTopic = (topicTitle: string) => {
    setSelectedTopics(prev => {
      const newSet = new Set(prev);
      if (newSet.has(topicTitle)) {
        newSet.delete(topicTitle);
      } else {
        newSet.add(topicTitle);
      }
      return newSet;
    });
  };

  const toggleCategory = (categoryName: string) => {
    setCollapsedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(categoryName)) {
        newSet.delete(categoryName);
      } else {
        newSet.add(categoryName);
      }
      return newSet;
    });
  };

  const handleAddSelected = () => {
    if (selectedTopics.size === 0) return;
    
    selectedTopics.forEach(topicTitle => {
      onSelectTopic(topicTitle);
    });
    
    toast.success('Topics added!', `Added ${selectedTopics.size} topic${selectedTopics.size > 1 ? 's' : ''} to your task list`);
    onClose();
  };

  const isTopicUsed = (topicTitle: string) => {
    return existingTasks.includes(topicTitle);
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-transparent bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white border-2 border-gray-300 p-8 max-w-md w-full rounded-lg">
          <div className="text-center">
            <div className="text-xl font-bold text-gray-800 mb-2">Loading topics...</div>
            <div className="text-gray-600">Please wait</div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white border-2 border-gray-300 p-8 max-w-md w-full rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">Error</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X className="w-6 h-6" />
            </button>
          </div>
          <p className="text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-transparent bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white border-2 border-gray-300 max-w-2xl w-full my-8 rounded-lg flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4 border-b-2 border-gray-300 rounded-t-lg flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Browse Available Topics</h2>
              {selectedTopics.size > 0 && (
                <p className="text-sm text-blue-100 mt-1">{selectedTopics.size} topic{selectedTopics.size > 1 ? 's' : ''} selected</p>
              )}
            </div>
            <button onClick={onClose} className="text-white hover:text-gray-200">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6 flex-1 overflow-y-auto">
          {/* Search and Filters */}
          <div className="mb-6 space-y-4 flex-shrink-0">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search topics..."
                className="w-full pl-10 pr-4 py-2 border-2 border-gray-300 rounded focus:outline-none focus:border-blue-500 text-gray-700"
              />
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Filter className="w-4 h-4 inline mr-1" />
                  Specialty
                </label>
                <select
                  value={specialtyFilter}
                  onChange={(e) => setSpecialtyFilter(e.target.value as 'Medicine' | 'Surgery' | 'Both' | 'All')}
                  className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:outline-none focus:border-blue-500 text-gray-700"
                >
                  <option value="All">All Specialties</option>
                  <option value="Medicine">Medicine</option>
                  <option value="Surgery">Surgery</option>
                  <option value="Both">Both</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Filter className="w-4 h-4 inline mr-1" />
                  Level
                </label>
                <select
                  value={levelFilter}
                  onChange={(e) => setLevelFilter(e.target.value)}
                  className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:outline-none focus:border-blue-500 text-gray-700"
                >
                  <option value="All">All Levels</option>
                  <option value="M1">M1</option>
                  <option value="M2S2">M2S2</option>
                  <option value="M3">M3</option>
                  <option value="S3">S3</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Filter className="w-4 h-4 inline mr-1" />
                  Category
                </label>
                <select
                  value={selectedCategory || ''}
                  onChange={(e) => setSelectedCategory(e.target.value || null)}
                  className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:outline-none focus:border-blue-500 text-gray-700"
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.category_name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Topics List */}
          {filteredTopics.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">No topics found matching your filters.</p>
              <p className="text-gray-500 text-sm mt-2">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {Object.entries(topicsByCategory).map(([categoryName, { category, topics }]) => {
                const isCollapsed = collapsedCategories.has(categoryName);
                
                return (
                  <div key={categoryName} className="border-2 border-gray-300 rounded">
                    <button
                      onClick={() => toggleCategory(categoryName)}
                      className="w-full px-4 py-3 font-bold text-white rounded-t flex items-center justify-between hover:opacity-90 transition-opacity"
                      style={{ backgroundColor: category.color }}
                    >
                      <span>{categoryName} ({topics.length})</span>
                      <span className="text-xl">{isCollapsed ? '▼' : '▲'}</span>
                    </button>
                    
                    {!isCollapsed && (
                      <div className="p-2">
                        {topics.map((topic) => {
                          const isUsed = isTopicUsed(topic.topic_title);
                          const isSelected = selectedTopics.has(topic.topic_title);
                          
                          return (
                            <button
                              key={topic.id}
                              onClick={() => !isUsed && handleToggleTopic(topic.topic_title)}
                              disabled={isUsed}
                              className={`w-full text-left px-4 py-3 border-b border-gray-200 last:border-b-0 transition-colors group relative ${
                                isUsed 
                                  ? 'bg-gray-100 cursor-not-allowed' 
                                  : isSelected
                                  ? 'bg-blue-50 hover:bg-blue-100'
                                  : 'hover:bg-gray-100'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                {/* Checkbox */}
                                <div className={`flex-shrink-0 w-5 h-5 border-2 rounded flex items-center justify-center ${
                                  isUsed
                                    ? 'border-gray-400 bg-gray-200'
                                    : isSelected
                                    ? 'border-blue-600 bg-blue-600'
                                    : 'border-gray-400 bg-white'
                                }`}>
                                  {isSelected && !isUsed && (
                                    <Check className="w-4 h-4 text-white" />
                                  )}
                                  {isUsed && (
                                    <X className="w-4 h-4 text-gray-500" />
                                  )}
                                </div>
                                
                                <div className="flex-1">
                                  <div className={`font-medium ${
                                    isUsed 
                                      ? 'text-gray-400 line-through' 
                                      : isSelected
                                      ? 'text-blue-700'
                                      : 'text-gray-800 group-hover:text-blue-600'
                                  }`}>
                                    {topic.topic_title}
                                  </div>
                                  <div className="flex items-center gap-2 mt-1">
                                    <span className={`text-xs px-2 py-0.5 rounded ${
                                      isUsed ? 'bg-gray-200 text-gray-500' : 'bg-gray-200 text-gray-700'
                                    }`}>
                                      {topic.specialty}
                                    </span>
                                    {topic.level && (
                                      <span className={`text-xs px-2 py-0.5 rounded ${
                                        isUsed ? 'bg-gray-200 text-gray-500' : 'bg-blue-100 text-blue-700'
                                      }`}>
                                        {topic.level}
                                      </span>
                                    )}
                                    {isUsed && (
                                      <span className="text-xs text-red-600 font-semibold">
                                        Already used in this course
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Fixed Footer with Summary and Actions */}
        <div className="border-t-2 border-gray-300 p-6 bg-gray-50 flex-shrink-0 space-y-4">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded">
            <div className="text-sm text-gray-700">
              <strong>{filteredTopics.length}</strong> topic{filteredTopics.length !== 1 ? 's' : ''} available
              {selectedCategory && ` in ${categories.find(c => c.id === selectedCategory)?.category_name}`}
              {specialtyFilter !== 'All' && ` for ${specialtyFilter}`}
              {levelFilter !== 'All' && ` at ${levelFilter} level`}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button
              onClick={handleAddSelected}
              disabled={selectedTopics.size === 0}
              className="flex-1 bg-blue-600 text-white py-3 rounded font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              Add Selected ({selectedTopics.size})
            </button>
            <button
              onClick={onClose}
              className="px-6 bg-gray-300 text-gray-700 py-3 rounded font-semibold hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}