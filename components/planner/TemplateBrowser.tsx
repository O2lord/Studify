'use client';

import { useState } from 'react';
import { useTemplates, StudyPlanTemplate } from '@/lib/hooks/useTemplates';
import { BookOpen, Calendar, CheckCircle, X } from 'lucide-react';
import { toast } from '@/lib/utils/toast';

type TemplateBrowserProps = {
  courseId: string;
  onImportSuccess: () => void;
  onClose: () => void;
};

export default function TemplateBrowser({ courseId, onImportSuccess, onClose }: TemplateBrowserProps) {
  const { templates, loading, error, importTemplate } = useTemplates();
  const [selectedTemplate, setSelectedTemplate] = useState<StudyPlanTemplate | null>(null);
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [importing, setImporting] = useState(false);

  const handleImport = async () => {
    if (!selectedTemplate) return;

    setImporting(true);
    try {
      await importTemplate(selectedTemplate.id, courseId, new Date(startDate));
      toast.success('Template imported!', `${selectedTemplate.template_name} has been added to your course`);
      onImportSuccess();
      onClose();
    } catch (err) {
      console.error('Error importing template:', err);
      toast.error('Failed to import template', 'Please try again');
    } finally {
      setImporting(false);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white border-2 border-gray-300 p-8 max-w-md w-full">
          <div className="text-center">
            <div className="text-xl font-bold text-gray-800 mb-2">Loading templates...</div>
            <div className="text-gray-600">Please wait</div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white border-2 border-gray-300 p-8 max-w-md w-full">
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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white border-2 border-gray-300 max-w-6xl w-full my-8">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4 border-b-2 border-gray-300">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Browse Study Plan Templates</h2>
            <button onClick={onClose} className="text-white hover:text-gray-200">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {templates.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No templates available at the moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {templates.map((template) => (
                <div
                  key={template.id}
                  onClick={() => setSelectedTemplate(template)}
                  className={`border-2 cursor-pointer transition-all ${
                    selectedTemplate?.id === template.id
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-300 hover:border-blue-400 bg-white'
                  }`}
                >
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-bold text-lg text-gray-800">{template.template_name}</h3>
                      {selectedTemplate?.id === template.id && (
                        <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      )}
                    </div>
                    
                    {template.description && (
                      <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                    )}

                    <div className="space-y-2">
                      {template.category && (
                        <div className="flex items-center gap-2 text-sm">
                          <BookOpen className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-700">{template.category}</span>
                        </div>
                      )}
                      
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-700">
                          {template.duration_days} days • {template.weeks.length} weeks
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Import Section */}
          {selectedTemplate && (
            <div className="mt-6 border-2 border-blue-600 bg-blue-50 p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Import Template</h3>
              
              <div className="mb-4">
                <div className="font-semibold text-gray-800 mb-2">Selected Template:</div>
                <div className="text-gray-700">{selectedTemplate.template_name}</div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full text-gray-500 px-3 py-2 border-2 border-gray-300 focus:outline-none focus:border-blue-500"
                />
                <p className="text-xs text-gray-600 mt-1">
                  The template will be imported starting from this date. All weeks will be scheduled accordingly.
                </p>
              </div>

              {/* Preview */}
              <div className="mb-4 bg-white border border-gray-300 p-3">
                <div className="text-sm font-semibold text-gray-700 mb-2">Preview:</div>
                <div className="text-xs text-gray-600 space-y-1">
                  <div>• {selectedTemplate.weeks.length} weeks will be created</div>
                  <div>
                    • {selectedTemplate.weeks.reduce((acc, w) => acc + w.daily_plans.length, 0)} daily plans will be added
                  </div>
                  <div>
                    • {selectedTemplate.weeks.reduce(
                      (acc, w) => acc + w.daily_plans.reduce((a, p) => a + p.tasks.length, 0),
                      0
                    )} tasks will be created
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleImport}
                  disabled={importing}
                  className="flex-1 bg-blue-600 text-white py-3 font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                  {importing ? 'Importing...' : 'Import Template'}
                </button>
                <button
                  onClick={() => setSelectedTemplate(null)}
                  disabled={importing}
                  className="flex-1 bg-gray-300 text-gray-700 py-3 font-semibold hover:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}